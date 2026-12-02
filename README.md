# PointAskAI Resources

Public, versioned distribution of additional data files that may legally be redistributed. The PointAskAI extension downloads only assets listed in its bundled, hash-pinned catalog and only after a user confirms installation. No executable code, JavaScript, WebAssembly, credentials, customer data, or commercial application source is distributed here.

## OCR language data

The `tessdata-fast-2024.08.01-1` GitHub Release contains individual `.traineddata` assets from the official `tesseract-ocr/tessdata_fast` project, pinned to commit `87416418657359cb625c412a48b6e1d6d41c29bd` (2024-08-01). The `frk` Git LFS pointer is excluded because it is not model data. Each shipped asset has a size and SHA-256 in [`catalog.json`](catalog.json). The `osd` asset is classified as auxiliary script/orientation data, not a conventional language, and is not shown in the text-language selector. English and Portuguese are already bundled in PointAskAI; the release also includes those source models to keep the published source snapshot complete.

Install one model at a time from the extension’s language manager. Downloads are never automatic. Installed data is stored locally and works offline. The extension does not fetch executable code or models from third-party hosts.

## License and attribution

The source project is licensed under Apache-2.0; see [`LICENSES/Apache-2.0.txt`](LICENSES/Apache-2.0.txt). Each catalog record identifies the original project, source commit, license, model engine compatibility, byte size, SHA-256, and versioned download URL. Model files remain attributed to their upstream project. The PointAskAI packaging scripts are provided under Apache-2.0.

## Reproducibility

- Source: https://github.com/tesseract-ocr/tessdata_fast
- Pinned source commit: `87416418657359cb625c412a48b6e1d6d41c29bd`
- Upstream Git tree date: 2024-08-01
- Release tag: `tessdata-fast-2024.08.01-1`
- Run `node scripts/prepare.mjs <output-directory>` to fetch the pinned source files and generate a SHA-256 catalog.
- Run `node scripts/validate.mjs <package-directory>` to validate every cataloged file’s size and hash.

The maintainer should retain an independent backup of the original source assets and generated catalog. Release immutability is enabled by GitHub’s repository/org policy when available; consumers additionally verify hashes from the app-bundled catalog.
