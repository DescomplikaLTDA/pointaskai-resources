import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repository = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(process.argv[2] || '.');
const catalog = JSON.parse(await readFile(resolve(repository, 'translationCatalog.json'), 'utf8'));
await mkdir(output, { recursive: true });
for (const resource of catalog.resources) for (const file of resource.files) {
  const url = `https://firefox-settings-attachments.cdn.mozilla.net/${file.sourceAttachment}`;
  const response = await fetch(url, { redirect: 'follow' });
  if (!response.ok || new URL(response.url).hostname !== 'firefox-settings-attachments.cdn.mozilla.net') throw new Error(`Upstream download failed for ${file.name}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  const hash = createHash('sha256').update(bytes).digest('hex');
  if (bytes.byteLength !== file.sizeBytes || hash !== file.sha256) throw new Error(`Source integrity mismatch for ${file.name}`);
  await writeFile(resolve(output, file.name), bytes, { flag: 'wx' });
  console.log(`Prepared ${file.name}: ${bytes.byteLength} bytes, SHA-256 ${hash}`);
}
