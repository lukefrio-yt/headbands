# HeadBands – neonová šaráda

Hra typu *Heads Up! / Charády* v čistém HTML + CSS + JS. Jen 3 soubory: `index.html`, `style.css`, `script.js`.

## Spuštění

1. Otevři `index.html` v prohlížeči (stačí dvojklik).
2. **Registrace**: vytvoř si účet jménem + heslem. Postup (coiny, statistiky, koupené věci) se ukládá v prohlížeči. Více hráčů na jednom zařízení = každý svůj účet.
3. **Host**: nechceš-li účet, klikni „Pokračovat bez účtu (host)“ – hraje se hned, postup se ale neukládá.

## Ovládání

- **Mobil (gyroskop):** náklon **dolů** = správně (zelená), **nahoru** = přeskočit (červená).
- **PC:** šipky **↓** = správně, **↑** = přeskočit (nebo klávesy S/W a klikací tlačítka – volba v nastavení hry).

## Co hra umí

- **21 kategorií** včetně **„Zahraj to!“** (pantomima) s největším počtem slov.
- Slova za **×1, ×2 a ×3 body** (těžší = víc bodů, na slově to je vždy napsané).
- **Nastavení hry** po výběru kategorie: obtížnost (×1 / ×1,5 / ×2), čas (30–120 s), ovládání.
- **Coiny** za hru (podle bodů a obtížnosti) → **obchod s 23 položkami**: rámečky, barevná písmena, animovaná pozadí, efekty a boostery (2× body, +10 s, 3× body na první slova, volné přeskoče).
- **Statistiky** (hry, výhry, nejlepší skóre, body, coiny, slova…).
- **Pravidla** – ikonka **?** v pravém horním rohu.
- Neonový design s animacemi, fonty Orbitron + Exo 2.

## Gyroskop na mobilu (iOS)

Pro náklon telefonu je potřeba **HTTPS** (prohlížeč to vyžaduje). Otevři hru přes `npx serve --ssl .` (lokálně), Netlify Drop, GitHub Pages nebo ngrok. Po klepnutí na kategorii se iOS sám zeptá na povolení.

## Postup napříč zařízeními

Čistě statické soubory nemůžou mít vlastní server, takže **automatická synchro mezi zařízeními není možná** bez backendu. Použij **zálohovací kód** ve Statistikách: na zařízení A „Zkopírovat kód“, na zařízení B ho vlož do pole „Obnovit z kódu“ – obnoví se jméno, coiny, statistiky i nákupy.

## Struktura

| Soubor | Obsah |
| --- | --- |
| `index.html` | všechny obrazovky (login, menu, kategorie, nastavení, hra, výsledky, obchod, statistiky, pravidla) |
| `style.css` | neonový design, animace, témata pozadí, rámečky, styl písma |
| `script.js` | data kategorií + obchodu, účty, herní logika, gyroskop, obchod, statistiky |
