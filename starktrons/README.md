# Starktrons — Website

Landing page for **Starktrons**, a collection of 1,111 retro terminal NFTs launching on **Starknet**.

## Structure

```
index.html                  — the page (all sections)
assets/css/style.css        — styling (dark terminal theme)
assets/js/config.js         — EDIT THIS: mint price, date, contract, socials
assets/js/wallet.js         — Starknet wallet connect (Argent X / Braavos)
assets/js/gallery.js        — gallery, casing filter, search, trait modal, rarity
assets/js/main.js           — marquee, quantity control, mint button state
assets/data/gallery.json    — featured 24 Starktrons with real metadata traits
assets/data/rarity.json     — trait counts computed from all 1,111 metadata files
assets/img/                 — hero, favicon, and the 24 featured artworks
```

## Before launch — fill in `assets/js/config.js`

- `mintPrice` — e.g. `"0.05 ETH"` (currently `TBA`)
- `mintDate` — e.g. `"March 2027"` (currently `TBA`)
- `contractAddress` — once set, the MINT button activates automatically
- `socials` — X / Discord / Telegram links (footer placeholders until then)

Note: the mint button activates when a contract address is set, but the actual
on-chain mint transaction still needs to be wired to the deployed contract's
mint function in `assets/js/main.js`.

## Deploy

Static site — no build step. Drop the folder on Netlify, Vercel, GitHub Pages,
or any static host. All paths are relative, so it also works from a subfolder.

## Collection facts (from the supplied metadata)

- Supply: 1,111 (images + metadata, verified 1:1)
- Artwork: 1000×1000 PNG
- Traits: 6 categories, 45 variants — Casing (12), Background (5),
  Screen Lines (18), Emblem (4), Emblem Color (3), Badge (3)
- Metadata `image` fields still contain `ipfs://REPLACE_WITH_CID/...` —
  replace with the real IPFS CID before the contract reveal.
Live preview: https://nftzero.cash/starktrons/
