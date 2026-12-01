# CJSU Website

The website for **Calgary Jews Stand United** — a rebuild of the old Wix site at [cjsu.ca](https://www.cjsu.ca) as a fast, accessible static site. No build step, no framework: plain HTML, CSS and a little JavaScript.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: hero, next event, impact stats, values, recent events, donate band, mailing list |
| `about.html` | Mission, story, what we do, team, values |
| `events.html` | Upcoming and past events (auto-sorted) |
| `contact.html` | Get involved: volunteer / attend / donate, contact form, socials |
| `404.html` | Not-found page |

## Common updates

### Add an event
Edit **`assets/js/events.js`** only. Add an entry with a `date` (`YYYY-MM-DD`) and `title`, plus optional `time`, `location`, `summary`, `link` and `linkText`. Upcoming events show automatically on the Home and Events pages; once the date passes they move into "Past events" on their own.

### Make the forms deliver email
The contact form and mailing-list form need a form service because the site is static.
1. Create a free form at [formspree.io](https://formspree.io) (one for contact, one for the mailing list, or reuse one).
2. Paste the endpoints into `CJSU_CONFIG` at the top of **`assets/js/main.js`**.

Until then, submitting a form opens the visitor's email app addressed to CalgaryJewsStandUnited@gmail.com.

### Swap in the official logo
`assets/img/logo.svg` is a placeholder mark. Drop the real logo in `assets/img/` and update the `<img src>` in the header/footer of each page (search for `logo.svg`).

### Team photos
On `about.html`, replace an initials avatar (`<div class="avatar">OL</div>`) with `<div class="avatar"><img src="assets/img/team/ortal.jpg" alt=""></div>`.

### Header and footer
These are repeated in each `.html` file. If you change the navigation or footer, update all five pages.

## Run locally
Open `index.html` in a browser, or serve the folder:
```
python3 -m http.server 8000
```

## Deploy
Works on any static host:
- **GitHub Pages:** Settings → Pages → Deploy from branch → `main` / root. Then add `www.cjsu.ca` as the custom domain and point the DNS CNAME at `ortalgruner.github.io`.
- **Netlify / Cloudflare Pages:** connect the repo, no build command, publish directory `/`.
