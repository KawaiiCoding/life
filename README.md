# Life

A mobile-first PWA for your bank balance, fitness and focus. Everything is saved on your device (localStorage).

## Run locally

```sh
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy to GitHub Pages

Push to `main`, then in the repo go to **Settings → Pages → Source: GitHub Actions**.
The workflow in `.github/workflows/pages.yml` publishes the site.

After changing files, bump `CACHE` in `sw.js` (e.g. `life-v2`) so installed apps refresh.
