# APE WITH GUN — $APEGUN

Static one-page website for the Solana memecoin **Ape With Gun ($APEGUN)**, launched on pump.fun.
No build step, no dependencies — plain HTML, CSS and JavaScript. Deploys to Vercel as-is.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole page (hero, story, doctrine/tokenomics, how to buy, roadmap, FAQ, footer) |
| `styles.css` | All styling |
| `script.js` | Config, copy-to-clipboard, mobile menu, scroll reveals |
| `logo.png` | Original artwork (source image) |
| `hero.jpg`, `og-image.jpg`, `logo-512.png`, `favicon.png`, `apple-touch-icon.png` | Web-optimised versions generated from `logo.png` |

## Setting the real links (fontos / important)

Everything editable lives in the `CONFIG` object at the top of **`script.js`**:

```js
const CONFIG = {
  contract: 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // real mint address
  telegram: '',                                  // e.g. 'https://t.me/apegun'
  pumpfun:  ''                                   // e.g. 'https://pump.fun/coin/<mint>'
};
```

- The contract address is written into every place it appears on the page automatically.
- While `telegram` / `pumpfun` are empty strings, those buttons show a "coming soon" toast instead of navigating. Fill them in and they become real links.

*Magyarul:* csak a `script.js` tetején lévő `CONFIG` blokkot kell átírni — a CA, a Telegram link és a pump.fun link ott állítható, a weboldal többi része automatikusan frissül.

## Local preview

```bash
npx serve .
```

Or just open `index.html` in a browser.

## Deploy on Vercel

1. Import the GitHub repo at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Other**. Build command: none. Output directory: `.` (root).
3. Deploy.

## Disclaimer

$APEGUN is a meme token made for entertainment. Nothing on this site is financial advice.
