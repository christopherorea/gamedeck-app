<div align="center">

# 🪪 GameDeck Hub

> ***"Physical media isn't dead, not while I'm still alive."***

**A 100% stateless, zero-backend phygital backlog manager that turns your digital game library into collectible 3D `NTAG215` NFC cards — powered by your own Google Sheet.**

[![Live App](https://img.shields.io/badge/Live_App-GitHub_Pages-6366f1?style=for-the-badge)](https://christopherorea.github.io/gamedeck-app/)
[![Showcase](https://img.shields.io/badge/Showcase-Landing_Page-22d3ee?style=for-the-badge)](https://christopherorea.github.io/gamedeck-app/landing.html)
[![Excel Template](https://img.shields.io/badge/Template-.xlsx-10b981?style=for-the-badge)](https://christopherorea.github.io/gamedeck-app/assets/GameDeck_Template.xlsx)

<img src="assets/showcase/banner-phygital.jpg" alt="GameDeck Phygital Ecosystem" width="820" />

</div>

---

## 🧠 What is this?

Digital storefronts took away the shelf, the binder, and the ritual of picking a game off a rack. **GameDeck Hub** brings it back without locking you into any proprietary server or subscription:

- **Zero-server / 100% Stateless:** Pure vanilla HTML/CSS/JS hosted on GitHub Pages. No database, no user accounts, no telemetry.
- **Bring Your Own Sheet (BYOS):** Your Google Sheet is your backend. You deploy a tiny Google Apps Script (`apps-script/Code.gs`) inside *your* Google account, optionally lock it with an `API_TOKEN`, and connect in 1 click.
- **Phygital `NTAG215` NFC Cards:** Every game gets an ID (`J-001`, `J-002`, ...) and a 3D holographic card preview with a universal `GAMEDECK · PHYGITAL · NTAG215` back. Write `?id=J-001` to a physical NFC tag and tap your phone to open that game's progress instantly.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    NFC["🪪 Physical NTAG215 Card (?id=J-001)"] -->|Tap phone| App["🌐 GameDeck Hub (GitHub Pages / PWA)"]
    App -->|Offline / Local Mode| LS["💾 Browser localStorage"]
    App -->|GET / POST text/plain + API_TOKEN| GAS["⚡ Google Apps Script (Your Account)"]
    GAS -->|Reads & Writes| Sheet["📊 Google Sheet (Juegos / Consolas / WishList)"]
    GAS -->|Wikidata P2816 + __NEXT_DATA__| HLTB["⏱️ HowLongToBeat"]
```

### Why `text/plain` for `POST`?
Google Apps Script Web Apps do not respond to CORS `OPTIONS` preflight requests. Sending `POST` payloads with `Content-Type: text/plain;charset=utf-8` avoids preflight triggers while still parsing JSON cleanly inside `doPost(e)`.

---

## ✨ Key Features

- **📊 Interactive Dashboard:** KPIs (active pending hours, real backlog excluding `Ignorar`, total investment in games & hardware), console/player breakdowns, and priority queue (`Finalizar base`).
- **🎲 "Zero Guilt" Mood Picker (`¿Qué juego hoy?`):** Filter pending games by player, console, genre (9 classic genres), and remaining time, or spin the randomizer.
- **🪪 3D Holographic NFC Cards:** Interactive tilt + coin-toss 3D flip (`styles.css` + pointer events) in the split-screen editor and optional Library card grid.
- **⏱️ HowLongToBeat + Cover Lookup:** Resolves HLTB game IDs via Wikidata `P2816` and parses `__NEXT_DATA__` directly inside Apps Script (with Wikipedia & CheapShark fallbacks on the client).
- **📱 Mobile-First PWA + QR Device Handoff:** Bottom navigation bar, bottom-sheet modals, `no-referrer` cover loading, and a client-side QR generator (`qrcode.js`) in the **Conexión** tab to transfer your `?api=...&token=...` config from PC to phone with zero external QR services.
- **🌐 Full Multi-Language (`ES` / `EN` / `PT`):** 248+ translated UI keys while keeping internal Google Sheet values canonical.

---

## 🚀 Quick Start

### 1. Use it right now (no setup)
Open **[GameDeck Hub](https://christopherorea.github.io/gamedeck-app/)**. Without a Web App URL, it runs in **Local Mode** using `localStorage` (with an empty `data/seed.json` template).

### 2. Connect your own Google Sheet
1. Download [`assets/GameDeck_Template.xlsx`](assets/GameDeck_Template.xlsx) and import it into Google Sheets (`File → Import → Upload`). Keep the exact tab names: `Juegos`, `Consolas`, `WishList`.
2. In your Google Sheet, go to **Extensions → Apps Script** and paste [`apps-script/Code.gs`](apps-script/Code.gs) *(you can copy it directly from the **Conexión** tab in the app, which also displays its SHA-256 fingerprint)*.
3. *(Optional)* Set `API_TOKEN` at the top of `Code.gs` to protect write/read operations.
4. Click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`) and copy the `/exec` URL.
5. Paste the URL (and token) in the **Conexión** tab → **Guardar y Sincronizar**.

> See [`apps-script/INSTRUCCIONES_DEPLOY.md`](apps-script/INSTRUCCIONES_DEPLOY.md) for deployment & update details.

### 3. Run locally (Developers)
No build step, no bundler, no `node_modules`:

```bash
git clone https://github.com/christopherorea/gamedeck-app.git
cd gamedeck-app
python server.py
```

Open `http://127.0.0.1:8801`. (`server.py` serves static files and provides a local `/api/hltb` proxy endpoint for testing HLTB lookups without Apps Script.)

---

## 🔌 Apps Script API (`apps-script/Code.gs`)

All requests check `CONFIG.API_TOKEN` when non-empty.

| Method | `action` | Description |
| :--- | :--- | :--- |
| `GET` | `ping` | Health check & token verification |
| `GET` | `getAll` | Returns `{ juegos, consolas, wishlist, updatedAt }` |
| `POST` | `addGame` / `updateGame` / `deleteGame` | CRUD on `Juegos` (preserves row formulas in `A`, `H`, `I`) |
| `POST` | `batchUpdateCategories` | Bulk-updates genres (`E`), hours (`F`), and covers (`M`) |
| `POST` | `addWishlist` / `updateWishlist` / `deleteWishlist` | CRUD on `WishList` (preserves `A` & `I1` `SUM`) |
| `POST` | `addConsole` / `updateConsole` | CRUD on `Consolas` (preserves `A`) |
| `POST` | `fetchHltb` | Fetches `Main Story` hours & cover via Wikidata `P2816` + HLTB |

### Protected Sheet Formulas
`Code.gs` **never** overwrites formula columns:
- `Juegos!A` (`ID_Juego` `ARRAYFORMULA`), `Juegos!H` (`=F{row}*(1-G{row})`), `Juegos!I` (`=IF(H{row}=0,"Terminado","Pendiente")`)
- `Consolas!A` (`ID_Consola` `ARRAYFORMULA`)
- `WishList!A` (`ID_Wishlist` `ARRAYFORMULA`), `WishList!I1` (`=SUM(E:E)`)

---

## 🔗 URL Query Parameters (NFC & Quick Setup)

| Parameter | Example | Behavior |
| :--- | :--- | :--- |
| `?id=J-042` | `https://.../gamedeck-app/?id=J-042` | Opens the 3D card & edit modal directly for `J-042` (ideal for `NTAG215` chips) |
| `?api=...&token=...` | `https://.../gamedeck-app/?api=URL&token=KEY` | Auto-configures Google Sheets sync & saves to `localStorage` |

---

## 📁 Repository Structure

```text
gamedeck-app/
├── index.html                  # Main SPA shell & modals
├── app.js                      # State, Sheets sync, 3D cards, QR, i18n (ES/EN/PT)
├── styles.css                  # Dark theme, 3D holographic cards, mobile bottom-sheets
├── landing.html                # Phygital showcase & Google Form order modal
├── landing.js                  # Interactive 3D deck showcase & landing i18n
├── qrcode.js                   # Local client-side QR generator (MIT)
├── manifest.json / icon.svg    # PWA metadata & vector icon
├── server.py                   # Optional local dev server + /api/hltb proxy
├── data/seed.json              # Empty stateless seed template
├── assets/
│   ├── GameDeck_Template.xlsx  # Ready-to-import Google Sheets template
│   └── showcase/               # Optimized product showcase photography
└── apps-script/
    ├── Code.gs                 # Minified Google Apps Script API
    └── INSTRUCCIONES_DEPLOY.md # Deployment guide
```

---

<div align="center">

**Physical media isn't dead, not while I'm still alive.**

</div>
