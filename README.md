# vishnuchilamakuru.github.io

My profile site. Static pages, no build step.

- `index.html`: live projects, writing and contact links.
- `about/index.html`: current role, experience and skills, at `/about/`.
- `assets/site.css` and `assets/site.js`: styles and theme button, shared by both pages.
- `assets/analytics.js`: Google Analytics 4. Put the measurement ID in `GA_ID`; empty means no analytics. On for every visitor, no banner; the footer has an off switch. Events: `project_click`, `blog_click`, `social_click`, `coffee_click`, `other_click`, each with `link_name` and `link_place`.
- Only released projects are listed. To add one, copy an `<article class="card link">` in the "Live now" section of `index.html`, put a 1000x500 image in `assets/`, and update the `ls ~/projects` list in the hero.
- Link preview image: `assets/social-2.jpg`, used by both pages. Source: `tools/social-card.html`; screenshot it at 1200x630. Save a changed image under a new name and update `og:image` in both pages, because apps cache the old one. `assets/social.jpg` is the earlier design, kept as a fallback.
- Category colours are the `c-dev`, `c-mac`, `c-learn` and `c-play` classes.
- Preview: `python3 -m http.server 8792`, then open http://localhost:8792.

Font: JetBrains Mono, under the SIL Open Font License (see `assets/OFL-NOTICE.txt`).
