# Intense Softwares Website

Static GitHub Pages website for Intense Softwares:

https://intensesoftwares.github.io/IntenseSoftwares/

No build step or runtime framework is required. All pages share `styles.css`, `script.js`, and consistent header/footer markup.

## Canonical Pages

- Home: `https://intensesoftwares.github.io/IntenseSoftwares/`
- Support Hub (all apps): `https://intensesoftwares.github.io/IntenseSoftwares/support/`
- Website Privacy Policy: `https://intensesoftwares.github.io/IntenseSoftwares/privacy/`
- Website Terms & Conditions: `https://intensesoftwares.github.io/IntenseSoftwares/terms/`
- Intense Media Downloader: `https://intensesoftwares.github.io/IntenseSoftwares/intense-media-downloader/`
- Intense Media Downloader Privacy Policy (all 3 editions): `https://intensesoftwares.github.io/IntenseSoftwares/intense-media-downloader/privacy/`
- Intense Media Downloader Terms of Use (all 3 editions): `https://intensesoftwares.github.io/IntenseSoftwares/intense-media-downloader/terms/`
- Paint 2D: `https://intensesoftwares.github.io/IntenseSoftwares/paint-2d/`
- Paint 2D Privacy Policy: `https://intensesoftwares.github.io/IntenseSoftwares/paint-2d/privacy/`
- Paint 2D Terms of Use: `https://intensesoftwares.github.io/IntenseSoftwares/paint-2d/terms/`
- KMV Notice Board: `https://intensesoftwares.github.io/IntenseSoftwares/kmv-notice-board/`
- KMV Notice Board Privacy Policy: `https://intensesoftwares.github.io/IntenseSoftwares/kmv-notice-board/privacy/`

## Compatibility Redirects

Legacy Play Store legal routes remain in place as GitHub Pages-compatible HTML redirects (`meta refresh`, canonical tag, `noindex, follow`, and script fallback):

- `/intense-media-downloader/privacy-policy/` -> `/intense-media-downloader/privacy/`
- `/intense-media-downloader/terms-and-conditions/` -> `/intense-media-downloader/terms/`

## Additional Files

- `sitemap.xml` and `robots.txt` for search indexing (canonical URLs only).
- `404.html` using `/IntenseSoftwares/` root-relative asset paths for GitHub Pages.
- `assets/logo.png` (light theme) and `assets/logowhite.png` (dark theme).
- `assets/TARRGETLASERITAL.woff2` (brand wordmark font).

## Intense Media Downloader Edition Notes

- **Windows & Android Play Store** use the clean dot-free `IMD` brand mark (`intense-media-downloader/assets/imd-icon.svg`).
- **Android Uncensored** (**Intense Media Downloader +**) uses the dedicated `IMD+` mark and is published on GitHub Releases.
- Play Store documentation reflects the current v5.1.0+ feature set: minimal one-input workflow, local SQLite history (`imd_playstore.db`), finite non-DRM HLS (including byte-range & separate non-DRM audio muxing), bulk link file import, on-device image/media/archive tools, `MediaStore.Downloads` storage, and in-process `IMD-DC-v1` Device Connect (still zero `yt-dlp`, FFmpeg, or streaming-platform extraction).

## Related Repositories

- Intense Media Downloader: https://github.com/IntenseSoftwares/IntenseMediaDownloader
- Latest Release: https://github.com/IntenseSoftwares/IntenseMediaDownloader/releases/latest
