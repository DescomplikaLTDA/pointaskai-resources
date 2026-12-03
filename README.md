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

## Offline translation data

The `bergamot-0.4.9-mozilla-2026.12.02-1` release contains only the six binary data files listed in [`translationCatalog.json`](translationCatalog.json). It provides the individually validated English→Portuguese and Portuguese→English Mozilla Translations model pairs. The optional model data totals 73,361,858 bytes; install one direction at a time in the extension. Download requires user confirmation. Model data is not executable code, and the PointAskAI client downloads only from this repository's versioned Releases.

Source: [mozilla/translations](https://github.com/mozilla/translations), MPL-2.0. The Mozilla Firefox Translations Remote Settings collection record IDs, attachment paths, model versions, sizes, hashes, compatibility, and release URLs are recorded in `translationCatalog.json`; model files preserve their upstream bytes. The bundled Bergamot runtime is separately versioned and licensed, and is not downloaded by the client. See [`LICENSES/MPL-2.0.txt`](LICENSES/MPL-2.0.txt) and [`PROVENANCE.md`](PROVENANCE.md).

- Run `node scripts/prepare-translations.mjs <output-directory>` to fetch fixed upstream source attachments and verify them before preparation.
- Run `node scripts/validate-translations.mjs <package-directory>` to validate the prepared files against the fixed catalog.

The maintainer should retain an independent backup of the original source assets and generated catalog. Release immutability is enabled by GitHub’s repository/org policy when available; consumers additionally verify hashes from the app-bundled catalog.
