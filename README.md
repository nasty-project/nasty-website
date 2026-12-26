# nasty-website

Source of [nasty-project.eu](https://nasty-project.eu): a single static page (`index.html` + `style.css`), no build step.

## Screenshots

`shots/{light,dark}/*.webp` are captured from a live NASty with demo data:

```sh
cd tools && npm install
NASTY_URL=https://<box> NASTY_USER=admin NASTY_PASS=... node capture.mjs
```

Needs `cwebp` on PATH. The page shows the light or dark set to match the visitor's system theme.

## Link-preview card

`assets/social-card.png` (1200×630) is the image social sites and chat apps show for links to the page. It's rendered from `tools/social-card.html`; re-run after changing it or the dark dashboard shot:

```sh
cd tools && npm install && node social-card.mjs
```

## Preview locally

Open `index.html` in a browser.
