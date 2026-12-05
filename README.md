# Bråkbitarna

Bråk som del av helhet och del av antal, matematik åk 1–3 (Lgr22 MA.1-3.1.4).
Statisk app: index.html, styles.css, app.js, data.js. Allt ritas i kod, rösten är
förinspelade mp3-filer i `public/ljud` (ingen talsyntes; röst: Malin, ElevenLabs, via Shipholm).

- `python3 generate.py` → `stemmer.json` (alla meningar appen säger)
- `python3 mp3.py` → `public/ljud/<hash>.mp3` + `lines.js`
- `node verify.cjs` → 0 fel
- `python3 gor_ikon.py` → ikonerna
