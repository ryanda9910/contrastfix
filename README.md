<p align="center">
  <img src="assets/logo.svg" alt="contrastfix" width="96" height="96" />
</p>

<h1 align="center">contrastfix</h1>

<p align="center"><b>Find the failing color pairs. Fix them to the nearest accessible color.</b></p>

<p align="center">
  <img alt="license" src="https://img.shields.io/badge/license-MIT-34D399" />
  <img alt="deps" src="https://img.shields.io/badge/deps-zero-34D399" />
  <img alt="wcag" src="https://img.shields.io/badge/WCAG-2.1-blue" />
  <a href="https://ryanda9910.github.io/contrastfix/"><img alt="live" src="https://img.shields.io/badge/try%20it-live-34D399" /></a>
</p>

<p align="center"><b><a href="https://ryanda9910.github.io/contrastfix/">→ Try it live</a></b></p>

<p align="center">
  <img src="assets/demo.gif" alt="contrastfix demo: failing color pairs snapped to the nearest accessible color" width="780" />
</p>

Paste your colors (or your CSS). contrastfix computes the WCAG contrast ratio for
each text/background pair, flags the ones that fail, and **snaps each failing
color to the nearest accessible one** — same hue, just enough lightness to pass —
with a live preview. 84% of homepages still fail this, mostly because nobody
checked. One page, no build, no account, nothing leaves your browser.

## What it does

- **Real WCAG math** — relative-luminance contrast ratio, AA (4.5 / 3) and AAA (7 / 4.5).
- **Nearest accessible fix** — keeps the hue and saturation, moves lightness the
  least amount needed to pass. One click per pair, or "Fix all failing".
- **Paste CSS** — pulls out `color` + `background` pairs from a stylesheet.
- **Live preview** — see the text on its background update as you go.

## Use it

- **Online:** [ryanda9910.github.io/contrastfix](https://ryanda9910.github.io/contrastfix/)
- **Local:** clone and open `index.html` — it's a single static file, zero dependencies.

## How the fix works

For a failing pair it converts the text color to HSL, then searches lightness
values for the one closest to the original that clears the target ratio against
the actual background. So the fix looks like your color, just readable.

## License

MIT.
