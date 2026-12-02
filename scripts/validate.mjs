import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(process.argv[2] || '.');
const catalog = JSON.parse(await readFile(resolve(root, 'catalog.json'), 'utf8'));
if (catalog.schemaVersion !== 1 || !Array.isArray(catalog.resources)) throw new Error('Unsupported catalog schema');
let total = 0;
for (const item of catalog.resources) {
  if (!/^ocr\.tesseract-fast\.[a-z0-9_]+$/.test(item.id) || !/^https:\/\/github\.com\/DescomplikaLTDA\/pointaskai-resources\/releases\/download\/[a-z0-9._-]+\/[a-z0-9_]+\.traineddata$/.test(item.downloadUrl)) throw new Error(`Unsafe catalog entry: ${item.id}`);
  if (item.license !== 'Apache-2.0' || item.sourceCommit !== '87416418657359cb625c412a48b6e1d6d41c29bd' || item.compatibility?.engine !== 'Tesseract.js' || item.compatibility.minimumMajor !== 7) throw new Error(`Unverified provenance or compatibility: ${item.id}`);
  const bytes = await readFile(resolve(root, `${item.language}.traineddata`));
  const hash = createHash('sha256').update(bytes).digest('hex');
  if (bytes.length !== item.sizeBytes || hash !== item.sha256) throw new Error(`Integrity mismatch: ${item.id}`);
  total += bytes.length;
}
console.log(`Validated ${catalog.resources.length} packages; ${total} bytes; all SHA-256 hashes match.`);
