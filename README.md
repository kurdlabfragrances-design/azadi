# مطعم ئازادى 2 — Digital Restaurant Menu

A premium, mobile-first digital menu website for **مطعم ئازادى 2**. Customers scan a QR code at their table, open the menu in their browser, and browse food with photos, names, and prices — no app or registration required.

> **Important:** This is a *display-only* menu. There is no online ordering, cart, checkout, or payment. Customers order in person or call the restaurant for delivery.

---

## Features

- 🎨 Premium luxury-restaurant design (dark forest green, warm cream, gold accents)
- 🌐 3 languages: **Kurdish Sorani** (primary, RTL), **Arabic** (RTL), **English** (LTR)
- 📱 Mobile-first, fully responsive (2-col mobile → 4-col desktop)
- 🧭 Sticky category navigation with smooth scrolling + scroll-spy
- 🖼️ Lazy-loaded, consistent food photography
- ⚡ Lightweight vanilla HTML/CSS/JS — no build step, fast on slow connections
- 🔍 SEO-friendly metadata
- ♿ Accessible (skip link, semantic HTML, aria labels)

---

## Project structure

```
azadi/
├── index.html              # Main page (skeleton + SEO meta)
├── css/
│   └── style.css           # Design system & layout
├── js/
│   └── main.js             # i18n, menu rendering, scroll-spy
├── data/
│   └── menu.json           # ⭐ EDIT THIS — all menu data
├── images/
│   ├── brand/
│   │   └── logo.svg         # Restaurant logo mark
│   └── food/
│       └── food-01.svg ... food-20.svg   # Food photos (placeholders)
├── scripts/
│   └── generate-placeholders.js  # Regenerates placeholder images
└── README.md
```

---

## How to edit the menu

All menu data lives in **`data/menu.json`**. Open it in any text editor.

### Categories

```json
{
  "id": "kebab",
  "name": { "ku": "کەباب", "ar": "الكباب", "en": "Kebab" }
}
```

- `id` — unique slug, used for the section anchor. Only lowercase letters/numbers/dashes.
- `name` — the category name in Kurdish, Arabic, and English.

To add a new category, append an object to the `categories` array and set matching `category` values on your items.

### Food items

```json
{
  "id": 1,
  "name": { "ku": "ناوی خواردن", "ar": "اسم الطعام", "en": "Food Name" },
  "price": 8000,
  "currency": "IQD",
  "category": "kebab",
  "image": "images/food/food-01.svg",
  "available": true
}
```

| Field | Description |
|-------|-------------|
| `id` | Unique number. |
| `name.ku` | Kurdish Sorani name (primary). |
| `name.ar` | Arabic name. |
| `name.en` | English name. |
| `price` | Number only (e.g. `8000`). |
| `currency` | e.g. `"IQD"`. |
| `category` | Must match a category `id`. |
| `image` | Path to the photo, relative to the site root. |
| `available` | `true` to show, `false` to hide (e.g. sold out). |

### Adding real food photos

1. Put your photos in `images/food/` (use **WebP** or **AVIF** for best performance; JPG/PNG also work).
2. Reference them in `menu.json`, e.g. `"image": "images/food/tikka.webp"`.
3. Keep images reasonably sized (≈ 800–1200px wide) for fast mobile loading.

### Contact info (optional)

Fill in `contact` in `menu.json` to show address / phone / Instagram in the footer. Leave a field empty to hide it.

```json
"contact": {
  "address":   { "ku": "...", "ar": "...", "en": "..." },
  "phone":     { "ku": "0770 000 0000", "ar": "0770 000 0000", "en": "+964 770 000 0000" },
  "instagram": { "ku": "@azadi2", "ar": "@azadi2", "en": "@azadi2" }
}
```

The phone number becomes a clickable `tel:` link for delivery calls.

### Changing UI text / branding

UI strings (welcome message, footer, language labels) are in the `I18N` object at the top of **`js/main.js`**.

---

## Running locally

Because the menu is loaded from `data/menu.json` via `fetch`, serve the folder over HTTP (don't just double-click `index.html`).

**Option A — Node:**
```bash
npx serve .
# or
npm install -g serve && serve .
```

**Option B — Python:**
```bash
python -m http.server 8080
```

**Option C — VS Code:** install the "Live Server" extension and click *Go Live*.

Then open `http://localhost:8080`.

---

## Deployment

The site is fully static — host it anywhere that serves static files.

### Recommended (free, easy, HTTPS): Netlify / Vercel / GitHub Pages / Cloudflare Pages

1. Push this folder to a Git repo (or drag-and-drop into Netlify).
2. Deploy.
3. You get a permanent public URL, e.g. `https://azadi-menu.netlify.app`.

> Do **not** use a temporary `localhost` or tunnel URL for the final QR code — deploy first, then generate the QR code from the **live public URL**.

---

## Generating the QR code

Once the site is live at its permanent URL:

- Use any QR generator (e.g. qr-code-generator.com, or `qrcode` npm package).
- Point it to the **exact public URL** (e.g. `https://your-domain.com/`).
- Download as **PNG/SVG at high resolution** for printing on tables.
- Optionally add the restaurant name/logo around the QR for branding.

A ready-made generator script is included if you use Node:

```bash
npm install qrcode
node -e "require('qrcode').toFile('qr-code.png','https://YOUR-PUBLIC-URL/',{width:1024,margin:2})"
```

---

## Regenerating placeholder images

```bash
node scripts/generate-placeholders.js
```

This recreates the 20 elegant SVG placeholders and the logo. Replace them with real photos in `images/food/` for production.

---

## Performance notes

- Images use `loading="lazy"` and `decoding="async"`.
- Fonts are loaded with `display=swap`.
- No frameworks or heavy dependencies — the whole site is a few KB of HTML/CSS/JS.
- For production, convert photos to **WebP/AVIF** and keep them under ~150 KB each.
