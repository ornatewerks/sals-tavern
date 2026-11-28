# Fonts

Self-hosted so the homepage does not wait on Google Fonts.

- `fraunces-latin-v1.woff2` — Fraunces (variable: optical size + weight 500–800), Latin subset.
- `inter-tight-latin-v1.woff2` — Inter Tight (variable: weight 500–850), Latin subset.

Both come from Google Fonts and are licensed under the SIL Open Font License 1.1
(https://openfontlicense.org). Unused variation axes were removed to cut file size.

These files are served with a one-year immutable cache (see `vercel.json`).
If a font file ever changes, give it a new name (`-v2`) and update `index.html`.
