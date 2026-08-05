# Simply Taylor Olivia Photography — website

A single-page, static photography site. No build step, no dependencies — open
`index.html` in a browser or deploy this repo as-is.

```
.
├── index.html
├── styles.css
├── script.js
├── vercel.json
└── images/      ← drop Taylor's photos here
```

## Before it goes live

Everything below is a placeholder. Search for the bracketed text or the exact
string in the file listed.

| What | Where | Replace with |
|---|---|---|
| `[Your City, State]` (2 spots) | `index.html` — About "facts" list, Contact details | Real service area. Also worth adding to the `<title>` and meta description for local SEO. |
| `hello@simplytaylorolivia.com` (3 spots) | `index.html` header/footer, `script.js` error message | Real inquiry email |
| `instagram.com/simplytaylorolivia` | `index.html` — contact + footer | Real Instagram handle |
| `facebook.com/simplytaylorolivia` | `index.html` — footer | Real Facebook page (or delete the link) |
| `YOUR_FORM_ID` | `index.html` — `<form action="...">` | Formspree form ID (see below) |
| Prices `250` / `425` / `550` | `index.html` — `<span data-price>` | Taylor's real pricing |
| Package contents | `index.html` — Investment section `<ul>` | Real deliverables, turnaround, print options |
| Testimonials | `index.html` — Kind Words section | Real client quotes (with permission) |
| Turnaround "two to three weeks" | `index.html` — What to Expect, step 04 | Real delivery timeline |

## Photos

Any image that's missing shows a labeled linen placeholder instead of a broken
icon, so the site looks intentional while it's being filled in. Drop in files
with these exact names:

| File | Used for | Best shape |
|---|---|---|
| `hero.jpg` | Full-screen hero | Wide/landscape, 2400px+ |
| `senior.jpg`, `family.jpg`, `newborn.jpg` | Three session cards | Portrait, 3:4 |
| `taylor.jpg` | About section | Portrait, 4:5 |
| `break.jpg` | Full-width quote band | Wide/landscape |
| `gallery-01.jpg` … `gallery-10.jpg` | Portfolio grid | Mixed; 01 and 06 are tall, 04 and 09 are wide |

Portfolio tiles are tagged by category with `data-cat` on each `<figure>`
(`seniors`, `family`, `maternity`, `newborn`) — that's what the filter buttons
read. Add or remove tiles freely; the filter and lightbox pick them up
automatically.

Export at roughly 2000–2400px on the long edge and compress (TinyPNG, Squoosh,
or `sharp`) — a photography homepage with ten uncompressed exports is a slow
homepage.

## Wiring up the contact form

The form posts to [Formspree](https://formspree.io) so inquiries land in
Taylor's inbox with no server:

1. Create a free Formspree account and a new form.
2. Copy the form ID from the endpoint it gives you.
3. Replace `YOUR_FORM_ID` in the `<form action="…">` in `index.html`.

Until that's done, the form validates but refuses to submit and says so.

## Deploying

`vercel.json` serves the `.html`/`.css`/`.js` files statically, so importing
this repo into Vercel (or Netlify, or GitHub Pages) deploys it with no further
configuration — the site is the repo root.
