# Buy me a chai

A personal support page for Gourav Suresh. Pick an amount, add an optional note, and send a tip directly through UPI.

[Portfolio](https://codewithgourav.xyz)

![Desktop preview of the chai page, showing the amount picker and UPI checkout](assets/preview.png)

## Run locally

From the repository root, start a local server with Python 3:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/`. There is no build step, environment file, or backend. Fonts and the QR library are served locally. To send a payment, use a UPI app that handles the link, or scan the QR code from another device. The site itself does not process payments or store the name or note.

## How it works

- `index.html` and `style.css` define the responsive layout, using the dark palette and typography of Gourav’s portfolio.
- `script.js` holds the recipient and presets in `CONFIG`. It validates the amount and uses the same `upi://pay` link for the Pay button and QR code.
- `chai.svg` and `avatar.jpg` are the illustration and profile image. `assets/preview.png` is a capture of the running site.
- `vendor/` contains qrcode-generator, Josefin Sans, and Roboto Slab, with their respective license files.
