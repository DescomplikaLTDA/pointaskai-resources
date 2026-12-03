import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repository = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(process.argv[2] || '.');
const catalog = JSON.parse(await readFile(resolve(repository, 'translationCatalog.v2.json'), 'utf8'));
const registryBytes = await readFile(resolve(repository, 'sources/mozilla-translations-models-2026-12-03.json'));
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
if (hash(registryBytes) !== catalog.sourceRegistry.sha256) throw new Error('Pinned Mozilla registry SHA-256 mismatch');
const registry = JSON.parse(registryBytes.toString('utf8'));
if (registry.generated !== catalog.sourceRegistry.generated) throw new Error('Unexpected Mozilla registry snapshot');
await mkdir(output, { recursive:true });
const expected = new Set();
for (const resource of catalog.resources) {
  const pair = `${resource.from}-${resource.to}`;
  const record = (registry.models[pair] || []).find((item) => item.architecture === resource.compatibility.architecture && item.files?.model?.path === resource.modelPath && /^Release(?:\s|$)/.test(item.releaseStatus || ''));
  if (!record) throw new Error(`Pinned desktop Release record missing for ${pair}`);
  const roles = { model:'model', lexicon:'lexicalShortlist', vocabulary:'vocab', 'source-vocabulary':'srcVocab', 'target-vocabulary':'trgVocab' };
  for (const file of resource.files) {
    if (expected.has(file.name) || !/^[a-z0-9._-]+\.(?:bin|spm)$/.test(file.name) || file.name.includes('..')) throw new Error(`Invalid or duplicate package file ${file.name}`);
    expected.add(file.name);
    const source = record.files?.[roles[file.role]];
    const expectedUrl = `https://storage.googleapis.com/moz-fx-translations-data--303e-prod-translations-data/${source?.path || ''}`;
    if (!source?.path || source.path !== file.sourcePath || expectedUrl !== file.sourceUrl) throw new Error(`Pinned source mismatch for ${file.name}`);
    const response = await fetch(file.sourceUrl, { redirect:'follow', cache:'no-store' });
    if (!response.ok || new URL(response.url).hostname !== 'storage.googleapis.com') throw new Error(`Source download failed for ${file.name}`);
    const compressed = new Uint8Array(await response.arrayBuffer());
    const bytes = file.sourcePath.endsWith('.gz') ? gunzipSync(compressed) : compressed;
    if (bytes.byteLength !== file.sizeBytes || hash(bytes) !== file.sha256) throw new Error(`Integrity mismatch for ${file.name}`);
    await writeFile(resolve(output, file.name), bytes, { flag:'wx' });
    console.log(`Prepared ${file.name}: ${bytes.byteLength} bytes, SHA-256 ${file.sha256}`);
  }
}
const sums = [];
for (const name of [...expected].sort()) sums.push(`${catalog.resources.flatMap((item) => item.files).find((file) => file.name === name).sha256}  ${name}`);
await writeFile(resolve(output, 'SHA256SUMS.txt'), `${sums.join('\n')}\n`, { flag:'wx' });
console.log(`Prepared ${expected.size} data assets from a pinned registry snapshot.`);
