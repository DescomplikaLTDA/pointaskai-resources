# Model attribution and provenance

Every `.traineddata` asset in the `tessdata-fast-2024.08.01-1` release was retrieved from the root of `tesseract-ocr/tessdata_fast` at commit `87416418657359cb625c412a48b6e1d6d41c29bd` dated 2024-08-01. The upstream project identifies the files under Apache License 2.0. The original license text is preserved in `LICENSES/Apache-2.0.txt`.

The source tree contains 126 `.traineddata` paths. `frk.traineddata` is a 20-byte Git LFS pointer whose contents identify `deu_latf.traineddata`; it is not a trained model and is excluded. The other 125 root-level model blobs were checked against the upstream Git tree size and Git blob SHA-1 before packaging. Each released asset is independently checked against the SHA-256 recorded in `catalog.json`.

The release contains only model data. It does not contain JavaScript, WebAssembly, extension code, private configuration, credentials, or customer information. The model family is `tessdata_fast` 4.x LSTM and is used with the bundled Tesseract.js 7 engine. English and Portuguese are included in the release for catalog completeness; PointAskAI bundles its own English and Portuguese model data, so the extension does not download them as optional packages.

## Mozilla Firefox Translations models

The release `bergamot-0.4.9-mozilla-2026.12.02-1` contains six model data files, split into two independent directions: English→Portuguese model version 2.1 and Portuguese→English model version 2.0. The source project is [`mozilla/translations`](https://github.com/mozilla/translations), licensed MPL-2.0. The files were obtained from Mozilla's official Firefox Translations Remote Settings `translations-models` records; the exact record IDs, attachment locations, sizes and SHA-256 digests are pinned in `translationCatalog.json`. The source models were byte-verified against their attachment metadata before publishing. The application downloads only the PointAskAI release assets after explicit user confirmation and validates each size and SHA-256 again before local storage.

The six files total 73,361,858 bytes (36,348,853 bytes for English→Portuguese and 37,013,005 bytes for Portuguese→English). The SentencePiece vocabulary bytes are identical in these two upstream records and remain listed/stored independently to support installing and removing one direction. These are data files only; no executable code is published in the translation model release. The Apache-2.0 OCR release remains unchanged.
