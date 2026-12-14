# Vexora

Vexora is an online social media video downloader. You copy a video link,
paste it in the box, and the site shows the download options for that
platform.

## Run locally

There is no build step. Open `index.html` in a browser, or start a static
server:

```bash
python3 -m http.server 3000
```

Then open http://localhost:3000.

## Files

- `index.html` — the page
- `assets/styles.css` — the styles
- `assets/app.js` — link check, platform detection, options list

## Supported links

TikTok, Instagram, YouTube, Facebook, X, Vimeo and Reddit.

## Status

This version is the interface only. The "Save" button does not download a
file: that needs a server that fetches the video from the source and sends
it to the browser.

Save only videos that you own or that you have permission to download.
