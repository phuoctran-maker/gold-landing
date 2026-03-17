#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const CONFIG_PATH = path.join(__dirname, 'google-oauth.json');

function usage() {
  console.log(`Google Docs helper

Usage:
  node google-docs.js refresh
  node google-docs.js list
  node google-docs.js get <DOCUMENT_ID>
  node google-docs.js insert <DOCUMENT_ID> <TEXT>

Setup:
  1. Copy google-oauth.template.json to google-oauth.json
  2. Fill in client_id, client_secret, refresh_token
  3. Run a command above
`);
}

function loadConfig() {
  if (!fs.existsSync(CONFIG_PATH)) {
    console.error(`Missing ${CONFIG_PATH}. Copy google-oauth.template.json to google-oauth.json and fill it in.`);
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
}

async function refreshAccessToken(config) {
  const body = new URLSearchParams({
    client_id: config.client_id,
    client_secret: config.client_secret,
    refresh_token: config.refresh_token,
    grant_type: 'refresh_token'
  });

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Token refresh failed: ${res.status} ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

async function listDocuments(accessToken) {
  const query = new URLSearchParams({
    q: "mimeType='application/vnd.google-apps.document' and trashed=false",
    fields: 'files(id,name,modifiedTime,webViewLink)',
    orderBy: 'modifiedTime desc',
    pageSize: '100'
  });

  const res = await fetch(`https://www.googleapis.com/drive/v3/files?${query.toString()}`, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`List documents failed: ${res.status} ${JSON.stringify(data)}`);
  }
  return data.files || [];
}

async function getDocument(accessToken, documentId) {
  const res = await fetch(`https://docs.googleapis.com/v1/documents/${documentId}`, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Get document failed: ${res.status} ${JSON.stringify(data)}`);
  }
  return data;
}

async function insertText(accessToken, documentId, text) {
  const res = await fetch(`https://docs.googleapis.com/v1/documents/${documentId}:batchUpdate`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      requests: [
        {
          insertText: {
            location: { index: 1 },
            text
          }
        }
      ]
    })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Insert text failed: ${res.status} ${JSON.stringify(data)}`);
  }
  return data;
}

function summarizeDoc(doc) {
  const title = doc.title || '(untitled)';
  let text = '';
  const content = doc.body?.content || [];
  for (const block of content) {
    const elements = block.paragraph?.elements || [];
    for (const el of elements) {
      text += el.textRun?.content || '';
    }
  }
  return { title, preview: text.trim().slice(0, 1000) };
}

async function main() {
  const [cmd, ...args] = process.argv.slice(2);
  if (!cmd) {
    usage();
    process.exit(1);
  }

  const config = loadConfig();
  const accessToken = await refreshAccessToken(config);

  if (cmd === 'refresh') {
    console.log(JSON.stringify({ ok: true, access_token: accessToken }, null, 2));
    return;
  }

  if (cmd === 'list') {
    const files = await listDocuments(accessToken);
    console.log(JSON.stringify(files, null, 2));
    return;
  }

  if (cmd === 'get') {
    const [documentId] = args;
    if (!documentId) {
      usage();
      process.exit(1);
    }
    const doc = await getDocument(accessToken, documentId);
    console.log(JSON.stringify(summarizeDoc(doc), null, 2));
    return;
  }

  if (cmd === 'insert') {
    const [documentId, ...textParts] = args;
    const text = textParts.join(' ');
    if (!documentId || !text) {
      usage();
      process.exit(1);
    }
    const result = await insertText(accessToken, documentId, text);
    console.log(JSON.stringify({ ok: true, replies: result.replies?.length || 0 }, null, 2));
    return;
  }

  usage();
  process.exit(1);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
