// Generates a high-quality, print-ready QR code for the live menu URL.
//
// Usage:
//   1. Deploy the site and note the permanent public URL.
//   2. Install the qrcode package once:
//        npm install qrcode
//   3. Run:
//        node scripts/generate-qr.js "https://your-public-url/"
//
// Output: qr-code.png (1024px, high quality) + qr-code.svg (vector, infinitely scalable)

const path = require("path");
const QRCode = require("qrcode");

const url = process.argv[2];

if (!url) {
  console.error('Please provide the public URL, e.g.:');
  console.error('  node scripts/generate-qr.js "https://azadi-menu.netlify.app/"');
  process.exit(1);
}

if (!/^https?:\/\//i.test(url)) {
  console.error("URL must start with http:// or https://");
  process.exit(1);
}

(async () => {
  const outDir = path.join(__dirname, "..");
  const opts = {
    errorCorrectionLevel: "H", // High — survives printing/coffee stains
    margin: 2,
    color: { dark: "#0d2a22", light: "#ffffff" }, // forest green on white
  };

  await QRCode.toFile(path.join(outDir, "qr-code.png"), url, {
    ...opts,
    width: 1024,
    type: "png",
  });

  await QRCode.toFile(path.join(outDir, "qr-code.svg"), url, {
    ...opts,
    type: "svg",
  });

  console.log("✅ QR code generated for:", url);
  console.log("   qr-code.png  (1024px PNG — good for print)");
  console.log("   qr-code.svg  (vector SVG — infinitely scalable)");
  console.log("");
  console.log("Tip: keep a quiet zone (white border) around the QR when printing.");
})();
