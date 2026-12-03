# Model attribution and provenance

Every `.traineddata` asset in the `tessdata-fast-2024.08.01-1` release was retrieved from the root of `tesseract-ocr/tessdata_fast` at commit `87416418657359cb625c412a48b6e1d6d41c29bd` dated 2024-08-01. The upstream project identifies the files under Apache License 2.0. The original license text is preserved in `LICENSES/Apache-2.0.txt`.

The source tree contains 126 `.traineddata` paths. `frk.traineddata` is a 20-byte Git LFS pointer whose contents identify `deu_latf.traineddata`; it is not a trained model and is excluded. The other 125 root-level model blobs were checked against the upstream Git tree size and Git blob SHA-1 before packaging. Each released asset is independently checked against the SHA-256 recorded in `catalog.json`.

The release contains only model data. It does not contain JavaScript, WebAssembly, extension code, private configuration, credentials, or customer information. The model family is `tessdata_fast` 4.x LSTM and is used with the bundled Tesseract.js 7 engine. English and Portuguese are included in the release for catalog completeness; PointAskAI bundles its own English and Portuguese model data, so the extension does not download them as optional packages.

## Mozilla Firefox Translations models

The release `bergamot-0.4.9-mozilla-2026.12.02-1` contains six model data files, split into two independent directions: English→Portuguese model version 2.1 and Portuguese→English model version 2.0. The source project is [`mozilla/translations`](https://github.com/mozilla/translations), licensed MPL-2.0. The files were obtained from Mozilla's official Firefox Translations Remote Settings `translations-models` records; the exact record IDs, attachment locations, sizes and SHA-256 digests are pinned in `translationCatalog.json`. The source models were byte-verified against their attachment metadata before publishing. The application downloads only the PointAskAI release assets after explicit user confirmation and validates each size and SHA-256 again before local storage.

The six files total 73,361,858 bytes (36,348,853 bytes for English→Portuguese and 37,013,005 bytes for Portuguese→English). The SentencePiece vocabulary bytes are identical in these two upstream records and remain listed/stored independently to support installing and removing one direction. These are data files only; no executable code is published in the translation model release. The Apache-2.0 OCR release remains unchanged.
## Mozilla Translations expansion (Release 2)

- Upstream project: https://github.com/mozilla/translations (MPL-2.0).
- Registry snapshot: `sources/mozilla-translations-models-2026-12-03.json`, generated `2026-12-03T00:43:55Z`, SHA-256 `0a58b0a9e45c7876189e04025adfd8f0f864239e8cb506314a34d02150222cdf`.
- Model release records: desktop `Release`; architecture (`base-memory`, `base`, or `tiny`) and registry model asset path are recorded per direction in `translationCatalog.v2.json`.
- Included directions: English to each of 14 languages and the reverse; English↔Portuguese stays on immutable release 1 to preserve prior installed bytes. No non-English direct pair was selected; the PointAskAI engine can route between installed pairs through English and labels that intermediate step.
- Package: GitHub Release `bergamot-0.4.9-mozilla-2026.12.02-2`, 28 directions, 88 data files, 1,119,867,372 bytes. Individual asset SHA-256 values and upstream attachment paths are recorded in the catalog. All downloaded upstream archives were decompressed by the maintainer script; files are data-only.
- Redistribution: MPL-2.0 license and attribution are retained. No Mozilla executable code, JavaScript, or WebAssembly is redistributed by this release.
- Recovery copy: the prepared files and source snapshot are retained separately from this Git repository before release publication.
