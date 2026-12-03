import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(process.argv[2] || '.');
const repository = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(await readFile(resolve(repository, 'translationCatalog.json'), 'utf8'));
if (catalog.schemaVersion !== 1 || catalog.release !== 'bergamot-0.4.9-mozilla-2026.12.02-1' || catalog.license !== 'MPL-2.0' || !Array.isArray(catalog.resources)) throw new Error('Unsupported or unpinned translation catalog');
const expected = new Set();
let total = 0;
for (const resource of catalog.resources) {
  if (!/^translation\.mozilla\.(en-pt\.v2\.1|pt-en\.v2\.0)$/.test(resource.id) || resource.category !== 'offline-translation-model' || resource.license !== 'MPL-2.0' || resource.compatibility?.engine !== '@browsermt/bergamot-translator' || resource.compatibility.version !== '0.4.9' || !Array.isArray(resource.files) || resource.files.length !== 3) throw new Error(`Invalid resource record ${resource.id}`);
  let directionSize = 0;
  for (const file of resource.files) {
    if (!/^[a-z0-9.-]+\.(?:bin|spm)$/.test(file.name) || file.name.includes('..') || !Number.isSafeInteger(file.sizeBytes) || file.sizeBytes <= 0 || !/^[a-f0-9]{64}$/.test(file.sha256) || file.downloadUrl !== `https://github.com/DescomplikaLTDA/pointaskai-resources/releases/download/${catalog.release}/${file.name}`) throw new Error(`Invalid file record ${file.name}`);
    if (expected.has(file.name)) throw new Error(`Duplicate file ${file.name}`);
    expected.add(file.name);
    const bytes = await readFile(resolve(root, file.name));
    const hash = createHash('sha256').update(bytes).digest('hex');
    if (bytes.byteLength !== file.sizeBytes || hash !== file.sha256) throw new Error(`Size or SHA-256 mismatch: ${file.name}`);
    directionSize += bytes.byteLength;
    total += bytes.byteLength;
  }
  if (directionSize !== resource.sizeBytes) throw new Error(`Direction size mismatch: ${resource.id}`);
}
const names = await readdir(root);
if (names.length !== expected.size || names.some((name) => !expected.has(name))) throw new Error('Unexpected or missing files in translation package');
if (total !== 73361858) throw new Error(`Unexpected collection size: ${total}`);
console.log(`Validated ${expected.size} translation assets; ${total} bytes; all SHA-256 digests match.`);
