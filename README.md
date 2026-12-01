# Buy me a chai

A small support page for [Gourav Suresh](https://codewithgourav.xyz). Pick an amount, add an optional name and note, and send a tip straight to UPI — no account, no card, no middleman.

![The support page: a "Buy me a chai" headline on the left, and an amount picker with QR checkout on the right](assets/preview.png)

## Features

- Preset amounts plus a custom amount, validated between ₹10 and ₹1,00,000
- One UPI link powers both the Pay button and the QR code, so either route works
- Optional name and note are folded into the payment remark
- Copy the UPI ID in one tap, with a text-selection fallback and a screen-reader announcement
- Responsive dark theme that follows the portfolio, with keyboard support, visible focus rings, and reduced-motion respect
- No build step, no tracking, and no external requests — fonts and the QR library are served from `vendor/`

## Run locally

From the repository root:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open `http://127.0.0.1:4173/`. There is no environment file and no backend.

Opening `index.html` straight from the filesystem also works in most browsers, though a local server is closer to how it behaves when hosted.

## Payments

To pay, the page hands off to a UPI app that handles `upi://pay` links, or you scan the QR code from another device. The site never touches the money: no payment data is processed, and the name and note are only written into the UPI link in your browser — nothing is stored or sent anywhere else.

## Hosting

The site is plain HTML, CSS, and JavaScript, so any static host works — GitHub Pages, Netlify, Cloudflare Pages, or a folder on your own server.

## Credits

`vendor/` contains [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT), Josefin Sans (SIL OFL 1.1), and Roboto Slab (Apache 2.0), each with its license file. The chai illustration is original artwork for this page.
