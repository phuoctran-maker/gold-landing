#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const tls = require('tls');
const net = require('net');

const CONFIG_PATH = path.join(__dirname, 'gmail-config.json');

function usage() {
  console.log(`Gmail App Password helper

Usage:
  node gmail-app-password.js send <to> <subject> <body>
  node gmail-app-password.js list [limit]

Setup:
  1. Copy gmail-config.template.json to gmail-config.json
  2. Fill in email + app_password
  3. Run a command above
`);
}

function loadConfig() {
  if (!fs.existsSync(CONFIG_PATH)) {
    console.error(`Missing ${CONFIG_PATH}. Copy gmail-config.template.json to gmail-config.json and fill it in.`);
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
}

function b64(s) {
  return Buffer.from(s, 'utf8').toString('base64');
}

function b64url(input) {
  return Buffer.from(input, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function qp(str) {
  return str.replace(/[^\t\x20-\x3C\x3E-\x7E]|=/g, (ch) => {
    const hex = Buffer.from(ch).toString('hex').toUpperCase();
    return hex.match(/.{1,2}/g).map((b) => '=' + b).join('');
  });
}

function mimeWord(str) {
  return `=?UTF-8?Q?${qp(str).replace(/ /g, '_')}?=`;
}

function smtpSendCommand(socket, command, expectPrefix) {
  return new Promise((resolve, reject) => {
    let data = '';
    const onData = (chunk) => {
      data += chunk.toString('utf8');
      const lines = data.split(/\r?\n/).filter(Boolean);
      if (lines.length === 0) return;
      const last = lines[lines.length - 1];
      if (/^\d{3} /.test(last)) {
        socket.off('data', onData);
        if (!last.startsWith(expectPrefix)) {
          reject(new Error(`SMTP error on ${command || '<read>'}: ${data.trim()}`));
          return;
        }
        resolve(data.trim());
      }
    };
    socket.on('data', onData);
    if (command) socket.write(command + '\r\n');
  });
}

function tlsOptions(host, port) {
  const insecure = process.env.GMAIL_INSECURE_TLS === '1';
  return { host, port, rejectUnauthorized: !insecure };
}

async function sendMail(config, to, subject, body) {
  const socket = tls.connect(tlsOptions('smtp.gmail.com', 465));
  await new Promise((resolve, reject) => {
    socket.once('secureConnect', resolve);
    socket.once('error', reject);
  });

  await smtpSendCommand(socket, null, '220');
  await smtpSendCommand(socket, 'EHLO localhost', '250');
  await smtpSendCommand(socket, 'AUTH LOGIN', '334');
  await smtpSendCommand(socket, b64(config.email), '334');
  await smtpSendCommand(socket, b64(config.app_password), '235');
  await smtpSendCommand(socket, `MAIL FROM:<${config.email}>`, '250');
  await smtpSendCommand(socket, `RCPT TO:<${to}>`, '250');
  await smtpSendCommand(socket, 'DATA', '354');

  const message = [
    `From: ${config.email}`,
    `To: ${to}`,
    `Subject: ${mimeWord(subject)}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    '',
    body,
    '.'
  ].join('\r\n');

  await smtpSendCommand(socket, message, '250');
  await smtpSendCommand(socket, 'QUIT', '221');
  socket.end();
  return { ok: true };
}

function imapConnect() {
  return tls.connect(tlsOptions('imap.gmail.com', 993));
}

function waitForTagged(socket, tag) {
  return new Promise((resolve, reject) => {
    let data = '';
    const onData = (chunk) => {
      data += chunk.toString('utf8');
      if (data.includes(`\r\n${tag} OK`) || data.startsWith(`${tag} OK`) || data.includes(`\n${tag} OK`)) {
        socket.off('data', onData);
        resolve(data);
      } else if (data.includes(`\r\n${tag} NO`) || data.includes(`\r\n${tag} BAD`) || data.includes(`\n${tag} NO`) || data.includes(`\n${tag} BAD`)) {
        socket.off('data', onData);
        reject(new Error(data.trim()));
      }
    };
    socket.on('data', onData);
  });
}

async function imapCommand(socket, tag, command) {
  const waiter = waitForTagged(socket, tag);
  socket.write(`${tag} ${command}\r\n`);
  return waiter;
}

function parseHeaders(block) {
  const out = {};
  const lines = block.split(/\r?\n/);
  let current = null;
  for (const line of lines) {
    if (/^[ \t]/.test(line) && current) {
      out[current] += ' ' + line.trim();
      continue;
    }
    const m = line.match(/^([^:]+):\s*(.*)$/);
    if (m) {
      current = m[1].toLowerCase();
      out[current] = m[2];
    }
  }
  return out;
}

async function listInbox(config, limit = 10) {
  const socket = imapConnect();
  await new Promise((resolve, reject) => {
    socket.once('secureConnect', resolve);
    socket.once('error', reject);
  });

  await new Promise((resolve) => socket.once('data', () => resolve()));
  await imapCommand(socket, 'A001', `LOGIN ${JSON.stringify(config.email)} ${JSON.stringify(config.app_password)}`);
  await imapCommand(socket, 'A002', 'SELECT INBOX');
  const search = await imapCommand(socket, 'A003', 'SEARCH ALL');

  const match = search.match(/\* SEARCH(.*)\r?\nA003 OK/s);
  const ids = match ? match[1].trim().split(/\s+/).filter(Boolean) : [];
  const wanted = ids.slice(-limit).reverse();
  const results = [];

  for (const id of wanted) {
    const fetchRes = await imapCommand(socket, 'A004', `FETCH ${id} BODY.PEEK[HEADER.FIELDS (SUBJECT FROM DATE)]`);
    const headerMatch = fetchRes.match(/\{\d+\}\r?\n([\s\S]*?)\r?\n\)\r?\nA004 OK/);
    const headers = parseHeaders(headerMatch ? headerMatch[1] : '');
    results.push({
      id,
      from: headers.from || '',
      subject: headers.subject || '',
      date: headers.date || ''
    });
  }

  await imapCommand(socket, 'A005', 'LOGOUT');
  socket.end();
  return results;
}

async function main() {
  const [cmd, ...args] = process.argv.slice(2);
  if (!cmd) {
    usage();
    process.exit(1);
  }

  const config = loadConfig();

  if (cmd === 'send') {
    const [to, subject, ...bodyParts] = args;
    const body = bodyParts.join(' ');
    if (!to || !subject || !body) {
      usage();
      process.exit(1);
    }
    const result = await sendMail(config, to, subject, body);
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  if (cmd === 'list') {
    const limit = Number(args[0] || '10');
    const messages = await listInbox(config, limit);
    console.log(JSON.stringify(messages, null, 2));
    return;
  }

  usage();
  process.exit(1);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
