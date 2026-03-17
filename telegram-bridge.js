#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const OPENCLAW_CONFIG = path.join(process.env.HOME || '', '.openclaw', 'openclaw.json');
const BRIDGE_CONFIG = path.join(__dirname, 'telegram-bridge.json');

function usage() {
  console.log(`Telegram bridge

Usage:
  node telegram-bridge.js send "Noi dung can gui"
  node telegram-bridge.js send-to <chatId> "Noi dung can gui"

Setup:
  1. Optional: create telegram-bridge.json to override defaults
  2. Uses bot token from ~/.openclaw/openclaw.json
`);
}

function loadJson(file) {
  if (!fs.existsSync(file)) return {};
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function loadConfig() {
  const oc = loadJson(OPENCLAW_CONFIG);
  const bridge = loadJson(BRIDGE_CONFIG);
  const botToken = bridge.botToken || oc?.channels?.telegram?.botToken;
  const defaultTo = bridge.defaultTo || '5596128692';
  const allowTo = bridge.allowTo || [defaultTo];

  if (!botToken) throw new Error('Missing Telegram bot token');
  return { botToken, defaultTo, allowTo };
}

function assertAllowed(to, allowTo) {
  if (!allowTo.includes(String(to))) {
    throw new Error(`Target ${to} is not in allowlist`);
  }
}

async function sendMessage(botToken, chatId, text) {
  const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text
    })
  });

  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(`Telegram send failed: ${res.status} ${JSON.stringify(data)}`);
  }
  return data.result;
}

async function main() {
  const [cmd, ...args] = process.argv.slice(2);
  if (!cmd) {
    usage();
    process.exit(1);
  }

  const config = loadConfig();

  if (cmd === 'send') {
    const text = args.join(' ').trim();
    if (!text) {
      usage();
      process.exit(1);
    }
    const result = await sendMessage(config.botToken, config.defaultTo, text);
    console.log(JSON.stringify({ ok: true, chatId: String(config.defaultTo), messageId: result.message_id }, null, 2));
    return;
  }

  if (cmd === 'send-to') {
    const [chatId, ...textParts] = args;
    const text = textParts.join(' ').trim();
    if (!chatId || !text) {
      usage();
      process.exit(1);
    }
    assertAllowed(chatId, config.allowTo.map(String));
    const result = await sendMessage(config.botToken, chatId, text);
    console.log(JSON.stringify({ ok: true, chatId: String(chatId), messageId: result.message_id }, null, 2));
    return;
  }

  usage();
  process.exit(1);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
