# Yo Yo Honey Singh — YOYO Radio

A free cinematic music player for **Yo Yo Honey Singh** party anthems.  
Black & gold vibes, frosted dock, and **no login required** — just press play.

---

## Features

- **109 Honey Singh hits** (YouTube IFrame API, audio-first UI)
- Full-bleed YOYO art backgrounds with soft crossfade
- Live **Online** and **Listening** counts
- Seek, volume, mute, like ♥, queue (All / Liked)
- Share + Follow / Subscribe chips
- Mobile-friendly single-viewport layout
- Tab title: **Yo Yo Honey Singh**

---

## Quick start

```bash
cd ~/Desktop/yoyo
python3 server.py
```

Open **[http://localhost:5174](http://localhost:5174)**.

> Static-only fallback (no live presence): `python3 -m http.server 5174`

---

## Keyboard

| Key | Action |
| --- | --- |
| Space | Play / pause |
| ← → | Seek |
| ↑ ↓ | Volume |
| N / P | Next / previous |
| Q | Queue |
| M | Mute |
| F | Like |
| S | Share |

---

## Project structure

```text
yoyo/
├── index.html
├── styles.css
├── app.js
├── server.py          # port 5174 + presence API
├── assets/            # 1–7 art + favicons
├── .gitignore
└── README.md
```

## Customize

- Songs: `app.js` → `tracks`
- Look: `styles.css` (gold/black theme)
- Copy / social links: `index.html`

## License / credit

Fan radio UI for listening via **YouTube embeds**.  
Rights remain with Yo Yo Honey Singh / labels / YouTube.
