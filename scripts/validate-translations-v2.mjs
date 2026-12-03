import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(process.argv[2] || '.');
const repository = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(await readFile(resolve(repository, 'translationCatalog.v2.json'), 'utf8'));
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
if (catalog.schemaVersion !== 2 || catalog.release !== 'bergamot-0.4.9-mozilla-2026.12.02-2' || catalog.license !== 'MPL-2.0' || catalog.engine?.name !== '@browsermt/bergamot-translator' || catalog.engine.version !== '0.4.9' || catalog.resources.length !== 28) throw new Error('Unsupported or unpinned translation catalog');
const expected = new Map();
let total = 0;
for (const resource of catalog.resources) {
  const pair = `${resource.from}-${resource.to}`;
  if (!/^translation\.moz-translations\.[a-z_]+-[a-z_]+\.(?:base-memory|base|tiny)$/.test(resource.id) || resource.category !== 'offline-translation-model' || resource.license !== 'MPL-2.0' || resource.version !== `Mozilla Translations desktop Release/${resource.compatibility.architecture}` || !['base-memory','base','tiny'].includes(resource.compatibility.architecture) || resource.compatibility?.engine !== catalog.engine.name || resource.compatibility.version !== catalog.engine.version || !Array.isArray(resource.files) || !resource.files.some(({ role }) => role === 'model') || !resource.files.some(({ role }) => role === 'lexicon') || !(resource.files.some(({ role }) => role === 'vocabulary') || (resource.files.some(({ role }) => role === 'source-vocabulary') && resource.files.some(({ role }) => role === 'target-vocabulary')))) throw new Error(`Invalid resource record ${resource.id} (${pair})`);
  let size = 0;
  for (const file of resource.files) {
    if (!/^[a-z0-9._-]+\.(?:bin|spm)$/.test(file.name) || file.name.includes('..') || !Number.isSafeInteger(file.sizeBytes) || file.sizeBytes <= 0 || !/^[a-f0-9]{64}$/.test(file.sha256) || file.license !== 'MPL-2.0' || file.downloadUrl !== `${resource.downloadBaseUrl}/${file.name}` || !file.sourceUrl.startsWith('https://storage.googleapis.com/moz-fx-translations-data--303e-prod-translations-data/')) throw new Error(`Invalid file metadata ${file.name}`);
    if (expected.has(file.name)) throw new Error(`Duplicate asset ${file.name}`);
    const bytes = await readFile(resolve(root, file.name));
    if (bytes.byteLength !== file.sizeBytes || hash(bytes) !== file.sha256) throw new Error(`Size or SHA-256 mismatch: ${file.name}`);
    expected.set(file.name, file.sha256); size += bytes.byteLength; total += bytes.byteLength;
  }
  if (size !== resource.sizeBytes) throw new Error(`Direction size mismatch for ${pair}`);
}
const names = await readdir(root);
if (names.length !== expected.size + 1 || names.some((name) => name !== 'SHA256SUMS.txt' && !expected.has(name))) throw new Error('Unexpected or missing translation package file');
const sums = await readFile(resolve(root, 'SHA256SUMS.txt'), 'utf8');
for (const [name, digest] of expected) if (!sums.split(/\r?\n/).includes(`${digest}  ${name}`)) throw new Error(`Missing detached checksum ${name}`);
console.log(`Validated ${expected.size} data files in ${catalog.resources.length} directions; ${total} bytes; hashes match.`);
