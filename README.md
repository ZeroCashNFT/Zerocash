# Zerocash ($ZEC)

Official landing page for **Zerocash ($ZEC)** — a meme coin and NFT PFP project:
*"Calm Legend. One ZeroCash."* — Empty head, full wallet. The chillest character in meme land.

Website ini adalah one-page landing site untuk token $ZEC dan koleksi NFT Zerocash
yang terdiri dari **2,222 unique PFPs**. Holders can mint, stake their NFT, and share
in rewards funded by $ZEC trading fees.

> **Project status — not live yet.**
> Contract address (CA), mint price, and mint date are still **COMING SOON / TBA**.
> There is no wallet connection and no live mint on this site yet.
> $ZEC is a meme coin with no promise of returns. Only spend what you can afford to lose.

## Token & Collection Facts

| Item | Value |
| --- | --- |
| Project name | Zerocash |
| Ticker | $ZEC |
| Token total supply | 1B |
| Trading fee | BUY 3% / SELL 3% |
| Contract address | COMING SOON |
| NFT collection supply | 2,222 unique PFPs |
| Max per wallet | 5 |
| Mint price / mint date | TBA |
| Mint status | COMING SOON |

Semua nilai di atas terpusat di satu file konfigurasi: `assets/js/config.js`.
To update the contract address, mint price, or mint status when the project goes
live, edit that file only — do not hard-code values in the HTML.

## Project Structure

```text
.
├── index.html              # Page structure only (HTML)
├── assets/
│   ├── css/
│   │   └── style.css       # All styling (previously inline in a <style> block)
│   └── js/
│       ├── config.js       # Central config: project name, $ZEC token, fees,
│       │                   # NFT supply, mint status, contract address
│       └── main.js         # All behaviour (previously one inline <script> block):
│                           # ticker, NFT strip, gallery rendering, mint panel,
│                           # scroll / reveal animations
├── data/
│   └── collection.json     # Gallery collection data (12 pieces), extracted
│                           # verbatim from the source gallery data
├── README.md
└── .gitignore
```

Catatan restrukturisasi: project ini awalnya satu file HTML tunggal
(`index-live.html`, dengan CSS dan JavaScript inline). Kode yang sama sekarang
dipecah per fungsi ke file-file di atas — tanpa perubahan desain visual, warna,
font, teks, atau urutan section.

The WebP artwork (logo, NFT strip images, hero image) remains embedded as base64
data URIs inside `assets/js/main.js`, exactly as in the original file. Extracting
it into separate image files was intentionally skipped to avoid corrupting or
losing artwork during the restructuring.

## Run Locally / Menjalankan di Lokal

No build step is required — this is a plain HTML/CSS/JavaScript static site.

Option 1 — just open the file:

```text
Open index.html in a browser.
```

Option 2 — local server (recommended, so relative paths behave like production):

```bash
# Python 3
python3 -m http.server 8000

# or Node.js
npx serve .
```

Then open <http://localhost:8000> in your browser.

## Deploy (GitHub Pages)

1. Push this project to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**,
   select the `main` branch and the `/ (root)` folder, then **Save**.
4. GitHub Pages will publish the site; `index.html` at the repository root is
   the entry point and all assets load via relative paths
   (`assets/css/style.css`, `assets/js/config.js`, `assets/js/main.js`).

## Small Audit Fixes Included

Perubahan kecil berikut ikut diterapkan selama restrukturisasi (tanpa mengubah desain):

1. **COPY button disabled while the CA is COMING SOON** — previously it copied the
   text "Coming soon" and showed a false "Copied!" message. It now stays disabled
   until a real contract address is set in `assets/js/config.js`.
2. **Mint quantity stepper (+ / −) disabled** while mint is not open, matching the
   already-disabled mint button.
3. **Fee label clarified** as `BUY 3% / SELL 3%`.
4. **Status wording unified** to `COMING SOON` in the hero, mint panel, and token
   section. (Harga dan tanggal mint tetap ditulis `TBA`, karena itu nilai, bukan status.)
