import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(process.argv[2] || '.');
const catalog = JSON.parse(await readFile(resolve(root, 'catalog.json'), 'utf8'));
const sourceCommit = '87416418657359cb625c412a48b6e1d6d41c29bd';
const release = 'tessdata-fast-2024.08.01-1';
if (catalog.schemaVersion !== 1 || catalog.sourceCommit !== sourceCommit || catalog.release !== release || !Array.isArray(catalog.resources) || catalog.resources.length !== 125) throw new Error('Unsupported or unpinned catalog');
const expectedFiles = new Set(catalog.resources.map(item => `${item.language}.traineddata`));
const packageFiles = (await readdir(root)).filter(file => file.endsWith('.traineddata'));
if (packageFiles.length !== expectedFiles.size || packageFiles.some(file => !expectedFiles.has(file))) throw new Error('Unexpected or missing model files in package directory');
if (new Set(catalog.resources.map(item => item.language)).size !== catalog.resources.length) throw new Error('Duplicate model language in catalog');
let total = 0;
for (const item of catalog.resources) {
  if (!/^ocr\.tesseract-fast\.[a-z0-9_]+$/.test(item.id) || !/^([a-z0-9_]+)$/.test(item.language) || item.id !== `ocr.tesseract-fast.${item.language}` || item.downloadUrl !== `https://github.com/DescomplikaLTDA/pointaskai-resources/releases/download/${release}/${item.language}.traineddata`) throw new Error(`Unsafe catalog entry: ${item.id}`);
  const category = item.language === 'osd' ? 'text-recognition-support' : 'text-recognition-language';
  if (!item.name || item.category !== category || item.license !== 'Apache-2.0' || item.project !== 'https://github.com/tesseract-ocr/tessdata_fast' || item.sourceCommit !== sourceCommit || item.compatibility?.engine !== 'Tesseract.js' || item.compatibility.minimumMajor !== 7) throw new Error(`Unverified provenance or compatibility: ${item.id}`);
  const bytes = await readFile(resolve(root, `${item.language}.traineddata`));
  const hash = createHash('sha256').update(bytes).digest('hex');
  if (bytes.length !== item.sizeBytes || hash !== item.sha256) throw new Error(`Integrity mismatch: ${item.id}`);
  total += bytes.length;
}
console.log(`Validated ${catalog.resources.length} packages; ${total} bytes; all SHA-256 hashes match.`);
