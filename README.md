# HeadBands – Neon Charades

A *Heads Up! / Charades*-style party web game built with pure HTML, CSS, and JavaScript (with a Czech UI).

## Features
- **21 Word Categories**: Includes *"Zahraj to!"* (pantomime) and themed decks with difficulty-weighted words (`×1`, `×2`, `×3` points).
- **Flexible Controls**:
  - **Mobile (Gyroscope)**: Tilt down for correct (green), tilt up to pass (red). *(Requires HTTPS on iOS/mobile browsers.)*
  - **Desktop**: Arrow keys (`↓` correct / `↑` pass), `S` / `W` keys, or on-screen buttons.
- **Game Settings**: Adjustable difficulty multipliers (`×1`, `×1.5`, `×2`), round timer (`30–120 s`), and control mode.
- **Coins & Shop (23 Items)**: Earn coins from games to unlock frames, colored letters, animated backgrounds, visual effects, and boosters (`2×` points, `+10 s`, `3×` points on first words, free skips).
- **Player Accounts & Statistics**: Local accounts (username + password) stored in `localStorage` for multiple players on one device, plus a Guest mode. Tracks games played, wins, high scores, coins, and words.

## Technologies
- HTML5
- CSS3 (Neon animations, Orbitron & Exo 2 Google Fonts)
- Vanilla JavaScript (ES6+, `DeviceOrientationEvent` gyroscope API, `localStorage`)

## How to Run
1. Download or clone the repository.
2. Open `index.html` directly in a web browser (desktop controls work immediately).
3. For mobile gyroscope controls, serve over **HTTPS** (e.g., GitHub Pages, Netlify Drop, or `npx serve --ssl .`).

---

# HeadBands – neonová šaráda (Česky)

Párty hra typu *Heads Up! / Charády* v čistém HTML, CSS a JavaScriptu. Skládá se ze 3 souborů: `index.html`, `style.css`, `script.js`.

## Hlavní funkce
- **21 kategorií** včetně *"Zahraj to!"* (pantomima) a slov bodovaných podle obtížnosti (`×1`, `×2`, `×3` body).
- **Ovládání**:
  - **Mobil (gyroskop)**: náklon **dolů** = správně (zelená), **nahoru** = přeskočit (červená). *(Pro gyroskop na mobilu je potřeba HTTPS.)*
  - **PC**: šipky (`↓` správně, `↑` přeskočit), klávesy `S`/`W` nebo klikací tlačítka.
- **Nastavení hry**: volba obtížnosti (`×1` / `×1,5` / `×2`), délky kola (`30–120 s`) a typu ovládání.
- **Coiny a obchod (23 položek)**: odemykání rámečků, barevných písmen, animovaných pozadí, efektů a boosterů (`2×` body, `+10 s`, `3×` body na první slova, volné přeskoče).
- **Účty a statistiky**: lokální registrace/přihlášení uložené v `localStorage` (více hráčů na jednom zařízení) i režim **Host**. Sledování her, výher, nejlepšího skóre, bodů, coinů a slov.

## Technologie
- HTML5
- CSS3 (neonový design s animacemi, fonty Orbitron + Exo 2)
- Vanilla JavaScript (ES6+, `DeviceOrientationEvent` gyroskop API, `localStorage`)

## Spuštění
1. Stáhněte nebo naklonujte tento repozitář.
2. Otevřete `index.html` přímo v prohlížeči (na PC funguje okamžitě).
3. Pro použití gyroskopu na mobilu spusťte hru přes **HTTPS** (např. GitHub Pages, Netlify Drop nebo lokálně `npx serve --ssl .`).
