# TYMECH Heating & Cooling website

Plain HTML, CSS, and JavaScript. No build step and no framework. Converted on 2026-11-27 from `TymechSiteV2.dc.html` (the Claude Design mockup).

## Files

- `index.html`: every page of the site. Home, What We Do, Gallery, Blog, "Not sure what's wrong?", and Request Service.
- `styles.css`: all styles. Brand colors sit as tokens at the top of the file.
- `app.js`: page switching and the request form. The settings block sits at the top.
- `assets/`: logo and 12 job photos.

## Put it online

Upload the whole folder to any static host. Netlify Drop (app.netlify.com/drop), Cloudflare Pages, and GitHub Pages all work. Point Tyler's domain at it once he has one.

To view it on your own computer, run this inside the folder and open `http://localhost:8000`:

```bash
python3 -m http.server 8000
```

## Page addresses

Each page has its own address, so you can link straight to it:

- `/#home`
- `/#gallery`
- `/#services`
- `/#blog`, with one address per post: `/#blog-no-heat`, `/#blog-ac-not-cooling`, `/#blog-furnace-filter`, `/#blog-repair-or-replace`
- `/#help`
- `/#request`

## Before launch

1. Connect the form. Make a free Web3Forms key at web3forms.com with Tyler's email, then paste it into `WEB3FORMS_KEY` at the top of `app.js`. Until you do, the form shows "Sent to Tyler" and sends nothing.
2. Set `SHOW_LAUNCH_NOTES` to `false` in `app.js`. That hides the dashed review notes.
3. Settle the open items below.

## Open items carried over from the mockup

- Former-employer photo: `work-garage-air-handler.jpg` shows another company's sticker and phone number. Get written permission or drop it.
- Captions: Tyler should confirm what each photo shows.
- About Tyler: he should approve the promises in it (repair before replacement, leaving the home cleaner).
- Google review rating: add it to the home page once Tyler has reviews.

## Changes from the mockup

- Each page has a real web address and a page title, and the browser Back button works.
- Menu items and quick-pick buttons are real links. The request choices are radio buttons, so keyboards and screen readers can use them.
- The boiler photo shrank from 4032px and 2.1 MB to 1200px and about 200 KB. The other photos are unchanged.
- The form has a hidden spam trap (Web3Forms reads the `botcheck` field).
- When the form is not connected, a launch note on the success screen says so.
