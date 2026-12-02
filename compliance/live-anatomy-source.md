# Anatomía en vivo: source and changes

This is an internal record, not served with the site. The pages, clips, posters and cards in `public/live-anatomy/` were copied from nyxera-anatomy.vercel.app on 2026-12-01. That site was made by Nyxera0x with the open-source `Nyxera0x/anatomy` Claude Code skill.

## What was changed

- **Branding removed:** the original site's logo, name, X and GitHub links, footer credits, Open Graph and Twitter tags, favicon, and the `NYXERA ANATOMY ·` caption over the video. The caption now reads `UMA ·`.
- **Retheming:** the pages use the UMA theme. The accent is UMA pink (`#e5154f`) and the light canvas is `#f6f6f8`. Text is set in DM Sans and headings in Cormorant Garamond, both served from `public/live-anatomy/fonts/`. They replace the original Inter and Instrument Serif, which were inlined as base64, and the Chivo Mono site-bar font. JetBrains Mono, used for the small numbers drawn on the video, is still inlined.
- **Site bar:** replaced by a UMA bar that holds a home link ("Anatomía en vivo"), the keyboard hint, the movement code and the ← → arrows.
- **Links:** site-root links now point to the local files (`index.html`, `push-up.html`, …).
- **Landing page:** `index.html` was rebuilt in the UMA style with the same cards and order.
- **Spanish translation:** all visible text is in Spanish (`lang="es"`): the landing page, the titles and descriptions, the site bar, the chapter names, titles and texts, the hotspot labels, the inspector names, facts and row labels, the words drawn on the canvases, the status words and the tissue names. Anatomy terms follow the platform's usage (cúbito, olécranon, astrágalo, gastrocnemio, sóleo, deltoides, retináculo flexor, tenar). Internal keys (hotspot anchors, tour picks, finger names) stay in English because the code looks them up. Numbers keep a decimal point, as in the original.
- **Unchanged:** the tracked data, the measurements quoted in the text, the clips, the posters, the card images and the interaction code. The only code changes are the colours, that the dark marks on the accent (play icon, selected hotspot cross, angle chip) are now white, and the translated strings.

## Licenses

- **Code and the biceps curl, push-up and calf raise examples:** MIT, from the `Nyxera0x/anatomy` repository. The MIT terms require its notice to accompany copies, so it is kept, unlinked, at `public/live-anatomy/LICENSE.txt`.
- **Lateral raise and fist:** published on the website only. They are not in the MIT repository and no license is stated. See N02 in `rights-register.json`.
- **Fonts:** DM Sans, Cormorant Garamond and JetBrains Mono are under the SIL Open Font License 1.1. See `public/licenses/`.

The specimens were generated with image and video models and measured from the picture. They are teaching material, not real dissections.
