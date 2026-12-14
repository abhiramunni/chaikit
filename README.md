# ChaiKit — Perfect Chai, Every Single Cup

**Live:** https://abhiramunni.github.io/chaikit/

One cup or eight, exactly right every time. ChaiKit is a free, single-page web app that works out the exact tea, milk, water and sugar for any number of cups, times the simmer, estimates caffeine before bed, and shows what a cup really costs at home versus the cafe.

No signup, no backend, no tracking. Everything you log stays in your browser's localStorage.

## What it does

1. **Brew calculator** — Six styles (Masala, Adrak, Elaichi, Irani, Sulaimani, Lemon), 1–8 cups, three cup sizes (cutting 90 ml, regular 150 ml, mug 240 ml), three strengths (Light, Regular, Kadak) and sugar from none to 2 teaspoons a cup. A paper "order ticket" fills in exact millilitres, spoons and grams, with step-by-step making instructions for the chosen style.
2. **Simmer timer** — A ring timer that follows your strength (Light 3 min, Regular 4, Kadak 5) or your own pick, with pause, reset and a gentle chime when the chai is ready to strain.
3. **House recipes** — Six recipe cards; tap one and the calculator and ticket switch to it instantly.
4. **Caffeine & sleep** — Estimates caffeine per cup, how much is still in you at bedtime (half-life ≈ 5 hours), and your last safe cup time.
5. **What a cup costs** — Home cost per cup from your own tea and milk prices, monthly cost, and savings versus cafe cups.
6. **Chai diary** — Log every brew, see the last seven days as bars, copy your week as text, remove the sample entries, or erase everything.
7. **Pantry shelf** — The eight things a chai shelf needs, with a progress bar that remembers your ticks.
8. **Stall secrets** — Six plain-language guides: simmer don't steep, ginger first, the two-rise rule, milk ratio, sugar, and the long pull.

Plus a cinematic steam intro (tap to skip, quick on return visits), a 30-second welcome tour, and warm editorial design with AI-generated chai photography and slow Ken Burns drift.

## Hand-checked examples

- Default (2 regular 150 ml cups, Masala, no sugar): 150 ml water + 150 ml milk, 2 tsp (4 g) tea, 300 ml total, 4-minute simmer.
- Kadak in a 240 ml mug: about 99 mg caffeine per cup.
- Irani style, 2 mugs (480 ml, 65% milk): 310 ml milk + 170 ml water.
- Caffeine: a regular cup (47 mg) at 5 PM leaves about 20 mg at an 11 PM bedtime; last safe cup ≈ 6:27 PM.
- Cost: tea ₹600/kg + milk ₹66/L makes a regular home cup ₹6.15; two a day is ₹369 a month versus ₹1,800 at a ₹30 cafe cup — ₹1,431 saved.

Caffeine and cost figures are honest estimates, not medical or financial advice.

## Tech

- One self-contained `index.html` (plus two WebP photos), vanilla HTML/CSS/JS, no build step, no dependencies.
- Fonts: Fraunces, Inter and Caveat from Google Fonts, with system fallbacks.
- State in `localStorage` under `chaikit_v1`; works offline after first load.
- QA: `qa-test.js` runs 67 headless jsdom assertions against the real page (maths, timer, diary, persistence, hygiene) — all passing, zero uncaught JS errors.

## Run it locally

Open `index.html` in any browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## License

MIT — see [LICENSE](LICENSE).
