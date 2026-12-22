#!/usr/bin/env node
'use strict';

// Validate the committed Git object, then syntax-check its decoded source.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const relativeFile = 'vendor/wolf-core/worker.js';
const file = path.join(root, relativeFile);
const expectedBlobSha = 'b54a7fbdb13d526a91aec227de698e48c3898ec8';

// Read the Git object itself so checkout line-ending conversion cannot cause
// a false mismatch between the committed blob and the upstream snapshot.
const raw = execFileSync('git', ['show', 'HEAD:' + relativeFile], {
  encoding: 'buffer',
  maxBuffer: 8 * 1024 * 1024
});
const blobSha = crypto.createHash('sha1')
  .update(Buffer.from('blob ' + raw.length + '\0'))
  .update(raw)
  .digest('hex');

if (blobSha !== expectedBlobSha) {
  throw new Error('Imported worker core Git blob differs from the pinned source snapshot.');
}

const source = fs.readFileSync(file, 'utf8');
if (!source.includes('export default {') || !source.includes('if (!env.DB)')) {
  throw new Error('Worker core entrypoint or required D1 binding was not found.');
}
if (!source.includes('CREATE TABLE IF NOT EXISTS users') ||
    !source.includes('CREATE TABLE IF NOT EXISTS settings')) {
  throw new Error('Worker D1 schema initialization markers are missing.');
}
execFileSync(process.execPath, ['--input-type=module', '--check'], {
  input: source,
  stdio: ['pipe', 'inherit', 'inherit']
});
process.stdout.write('PASS: Imported worker core matches pinned source; D1 markers and JavaScript syntax are valid.\n');
