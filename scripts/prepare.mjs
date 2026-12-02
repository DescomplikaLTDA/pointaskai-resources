import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const source = 'tesseract-ocr/tessdata_fast';
const revision = '87416418657359cb625c412a48b6e1d6d41c29bd';
const version = 'tessdata-fast-2024.08.01-1';
const out = resolve(process.argv[2] || 'prepared');
const previousCatalog = JSON.parse(await readFile(new URL('../catalog.json', import.meta.url), 'utf8'));
const knownNames = new Map(previousCatalog.resources.map(item => [item.language, item.name]));
const specialNames = { aze_cyrl: 'Azerbaijani (Cyrillic)', chi_sim_vert: 'Simplified Chinese (vertical)', chi_tra_vert: 'Traditional Chinese (vertical)', chr: 'Cherokee', deu_latf: 'German Fraktur', enm: 'Middle English', equ: 'Mathematical equations', fao: 'Faroese', fil: 'Filipino', fry: 'Western Frisian', gla: 'Scottish Gaelic', ita_old: 'Italian (legacy)', jpn_vert: 'Japanese (vertical)', kat_old: 'Georgian (legacy)', kor_vert: 'Korean (vertical)', osd: 'Script and orientation detection', spa_old: 'Spanish (legacy)', srp_latn: 'Serbian (Latin)', ton: 'Tongan', uzb_cyrl: 'Uzbek (Cyrillic)' };
const languageName = code => knownNames.get(code) || specialNames[code] || new Intl.DisplayNames(['en'], { type: 'language' }).of(code.split('_')[0]) || code;
const treeResponse = await fetch(`https://api.github.com/repos/${source}/git/trees/${revision}?recursive=1`, { headers: { 'User-Agent': 'PointAskAI-resource-preparer', 'Accept': 'application/vnd.github+json' } });
if (!treeResponse.ok) throw new Error(`Upstream tree request failed: ${treeResponse.status}`);
const tree = await treeResponse.json();
if (tree.truncated) throw new Error('Upstream tree response was truncated');
const files = tree.tree.filter(x => /^([^/]+)\.traineddata$/.test(x.path) && x.type === 'blob' && x.size >= 1024).sort((a,b) => a.path.localeCompare(b.path));
if (files.length !== 125) throw new Error(`Expected 125 compatible root models; got ${files.length}`);
await mkdir(out, { recursive: true });
const catalog = [];
for (const file of files) {
  const code = file.path.slice(0, -'.traineddata'.length);
  const response = await fetch(`https://raw.githubusercontent.com/${source}/${revision}/${file.path}`, { headers: { 'User-Agent': 'PointAskAI-resource-preparer' } });
  if (!response.ok) throw new Error(`${code}: upstream download failed: ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  const blob = createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${bytes.length}\0`), bytes])).digest('hex');
  if (bytes.length !== file.size || blob !== file.sha) throw new Error(`${code}: upstream size/Git blob mismatch`);
  await writeFile(resolve(out, file.path), bytes);
  catalog.push({ id: `ocr.tesseract-fast.${code}`, name: languageName(code), category: code === 'osd' ? 'text-recognition-support' : 'text-recognition-language', language: code, version, sizeBytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex'), license: 'Apache-2.0', project: `https://github.com/${source}`, sourceCommit: revision, downloadUrl: `https://github.com/DescomplikaLTDA/pointaskai-resources/releases/download/${version}/${file.path}`, compatibility: { engine: 'Tesseract.js', minimumMajor: 7, modelFamily: 'tessdata_fast 4.x LSTM' } });
}
await writeFile(resolve(out, 'catalog.json'), `${JSON.stringify({ schemaVersion: 1, generatedAt: '2024-08-01', source: `https://github.com/${source}`, sourceCommit: revision, release: version, resources: catalog }, null, 2)}\n`);
console.log(`Prepared ${catalog.length} models (${catalog.reduce((s,x)=>s+x.sizeBytes,0)} bytes) at ${out}`);
