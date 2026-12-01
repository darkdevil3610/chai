/* ---- Edit these lines to make the page yours ---- */
const CONFIG = {
  name: "Gourav :)",
  upiId: "gouravsuresh3608@oksbi",
  presets: [
    { amount: 30, label: "Cutting chai" },
    { amount: 60, label: "Chai & samosa" },
    { amount: 180, label: "Biriyani" }
  ]
};

const $ = (id) => document.getElementById(id);
const amt = $("amt"), donor = $("donor"), msg = $("msg");
const pay = $("pay"), warn = $("warn"), qrEl = $("qr"), copyBtn = $("copy");
const enc = encodeURIComponent;
const formatAmount = new Intl.NumberFormat("en-IN");

function buildPresets() {
  const wrap = $("presets");
  return CONFIG.presets.map(({ amount, label }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "opt";
    button.dataset.amount = amount;
    button.setAttribute("aria-pressed", "false");
    const price = document.createElement("span");
    price.className = "preset-price";
    price.textContent = "₹" + formatAmount.format(amount);
    const caption = document.createElement("span");
    caption.textContent = label;
    button.append(price, caption);
    button.addEventListener("click", () => {
      amt.value = amount;
      render();
    });
    wrap.appendChild(button);
    return button;
  });
}

function showQRMessage(message) {
  qrEl.removeAttribute("role");
  qrEl.removeAttribute("aria-labelledby");
  qrEl.textContent = message;
}

function drawQR(link) {
  if (typeof qrcode !== "function") {
    showQRMessage("QR unavailable. Use Pay with UPI or copy the UPI ID.");
    return;
  }

  const qr = qrcode(0, "M");
  qr.addData(link);
  qr.make();
  // Keep the four-module quiet zone and scale in the browser without clipping it.
  qrEl.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 16, scalable: true });
  qrEl.setAttribute("role", "img");
  qrEl.setAttribute("aria-labelledby", "scan-label pay-label");
}

function render() {
  const value = amt.valueAsNumber;
  const valid = amt.value !== "" && amt.validity.valid;

  presetButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(valid && Number(button.dataset.amount) === value));
  });

  if (!valid) {
    pay.removeAttribute("href");
    pay.setAttribute("aria-disabled", "true");
    $("pay-label").textContent = "Pay with UPI";
    amt.setAttribute("aria-invalid", "true");
    warn.hidden = false;
    warn.textContent = "Enter a whole amount from ₹10 to ₹1,00,000.";
    showQRMessage("Enter an amount to see your QR code.");
    return;
  }

  const who = donor.value.trim();
  const note = msg.value.trim();
  const tip = ["Tip", who && "from " + who, note && "- " + note].filter(Boolean).join(" ");
  const tn = Array.from(tip).slice(0, 80).join("").replace(/[\uD800-\uDFFF]/gu, "\uFFFD");
  const link = `upi://pay?pa=${enc(CONFIG.upiId)}&pn=${enc(CONFIG.name)}` +
               `&am=${value}&cu=INR&tn=${enc(tn)}`;

  pay.href = link;
  pay.removeAttribute("aria-disabled");
  $("pay-label").textContent = `Pay ₹${formatAmount.format(value)} with UPI`;
  amt.removeAttribute("aria-invalid");
  warn.hidden = true;
  drawQR(link);
}

const presetButtons = buildPresets();
const upiId = $("upi-id");
const copyLabel = $("copy-label");
const copyStatus = $("copy-status");
let copyTimer;

upiId.textContent = CONFIG.upiId;
copyBtn.disabled = false;
amt.value = CONFIG.presets[1]?.amount ?? CONFIG.presets[0]?.amount ?? "";
[amt, donor, msg].forEach((el) => el.addEventListener("input", render));

copyBtn.addEventListener("click", async () => {
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText(CONFIG.upiId);
    copyLabel.textContent = "Copied";
    copyStatus.textContent = "UPI ID copied to clipboard.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(upiId);
    selection?.removeAllRanges();
    selection?.addRange(range);
    copyLabel.textContent = "Copy the selected ID";
    copyStatus.textContent = "Automatic copy unavailable. Copy the selected UPI ID manually.";
  }
  copyTimer = setTimeout(() => {
    copyLabel.textContent = "Copy UPI ID";
    copyStatus.textContent = "";
  }, 3000);
});

render();
