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

The `bergamot-0.4.9-mozilla-2026.12.02-1` release contains the six binary data files listed in [`translationCatalog.json`](translationCatalog.json). It provides the previously validated English→Portuguese and Portuguese→English model pairs.

The `bergamot-0.4.9-mozilla-2026.12.02-2` release adds 28 Mozilla Translations desktop `Release` directions between English and Arabic, German, Spanish, French, Hindi, Indonesian, Italian, Japanese, Korean, Russian, Turkish, Vietnamese, Simplified Chinese, and Traditional Chinese. The registry supplies `base-memory`, `base`, or `tiny` architectures depending on the direction. English↔Portuguese remains on release `-1`, preserving installed model data. The new release contains 88 data files totalling 1,119,867,372 bytes. Every direction has its own resource record and every file has a fixed size and SHA-256 in [`translationCatalog.v2.json`](translationCatalog.v2.json). No non-English direct pair was found in the selected desktop Release records; cross-language translation routes through English and requires both directions to be installed.

Install only the model directions needed for a task, one package at a time, after explicit user confirmation. The data stays local and inference is offline. Downloads are not automatic. Model files are data, not executable code. Client downloads use only this repository's versioned Releases. For a full source inventory, see [`sources/mozilla-translations-models-2026-12-03.json`](sources/mozilla-translations-models-2026-12-03.json).

Source: [mozilla/translations](https://github.com/mozilla/translations), MPL-2.0. The Mozilla Firefox Translations Remote Settings collection record IDs, attachment paths, model versions, sizes, hashes, compatibility, and release URLs are recorded in `translationCatalog.json`; model files preserve their upstream bytes. The bundled Bergamot runtime is separately versioned and licensed, and is not downloaded by the client. See [`LICENSES/MPL-2.0.txt`](LICENSES/MPL-2.0.txt) and [`PROVENANCE.md`](PROVENANCE.md).

- Run `node scripts/prepare-translations.mjs <output-directory>` to fetch fixed upstream source attachments and verify them before preparation.
- Run `node scripts/validate-translations.mjs <package-directory>` to validate the prepared files against the fixed catalog.

For the expanded model set:

- The Mozilla registry snapshot is pinned by SHA-256 `0a58b0a9e45c7876189e04025adfd8f0f864239e8cb506314a34d02150222cdf` and generation time `2026-12-03T00:43:55Z`.
- Run `node scripts/prepare-translations-v2.mjs <output-directory>` to select only the pinned desktop Release records and architectures, fetch the corresponding official Mozilla data, decompress it, and verify file size and SHA-256 before saving.
- Run `node scripts/validate-translations-v2.mjs <package-directory>` to verify all 88 individual data files and detached checksums.
- The release includes `translationCatalog.v2.json`, `SHA256SUMS.txt`, and the MPL-2.0 license alongside the data assets. The resource repository stores provenance and scripts; the extension bundles its own hash-pinned catalog and never downloads executable code.

The maintainer should retain an independent backup of the original source assets and generated catalog. Release immutability is enabled by GitHub’s repository/org policy when available; consumers additionally verify hashes from the app-bundled catalog.
