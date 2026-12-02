# Model attribution and provenance

Every `.traineddata` asset in the `tessdata-fast-2024.08.01-1` release was retrieved from the root of `tesseract-ocr/tessdata_fast` at commit `87416418657359cb625c412a48b6e1d6d41c29bd` dated 2024-08-01. The upstream project identifies the files under Apache License 2.0. The original license text is preserved in `LICENSES/Apache-2.0.txt`.

The source tree contains 126 `.traineddata` paths. `frk.traineddata` is a 20-byte Git LFS pointer whose contents identify `deu_latf.traineddata`; it is not a trained model and is excluded. The other 125 root-level model blobs were checked against the upstream Git tree size and Git blob SHA-1 before packaging. Each released asset is independently checked against the SHA-256 recorded in `catalog.json`.

The release contains only model data. It does not contain JavaScript, WebAssembly, extension code, private configuration, credentials, or customer information. The model family is `tessdata_fast` 4.x LSTM and is used with the bundled Tesseract.js 7 engine. English and Portuguese are included in the release for catalog completeness; PointAskAI bundles its own English and Portuguese model data, so the extension does not download them as optional packages.
