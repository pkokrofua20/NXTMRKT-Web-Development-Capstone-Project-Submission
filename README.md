# NXTMRKT website

A responsive, two-page demo directory for NXTMRKT, a concept for discovering youth-owned Ghanaian brands.

## Pages
- `index.html` — landing page, featured brands and about section.
- `discover.html` — searchable/filterable directory and a validated demo submission form.

## Requirements covered
- Shared navigation linking both pages
- Semantic HTML landmarks and labelled form controls
- Alt text for images (the visual brand artwork is CSS-based and has accessible text alternatives)
- One external stylesheet: `styles.css`
- CSS Grid and Flexbox layouts
- Responsive mobile navigation and mobile layout
- JavaScript features: mobile menu toggle, category/search filtering, and form validation

## Run locally
Open `index.html` in a browser, or run a local server from this folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publish free with Netlify
1. Extract the ZIP file.
2. Go to https://app.netlify.com/drop
3. Drag the extracted `nxtmrkt-website` folder onto the page.
4. Netlify will publish it and provide a public URL.

The form is a front-end demonstration only. It validates input in the browser and does not send or store submissions. The listed brands and descriptions are illustrative examples; confirm details and obtain permission before using this as a live commercial directory.
