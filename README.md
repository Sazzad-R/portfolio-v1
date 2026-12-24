# Sazzad Hossain — Academic Portfolio

This is the independent working copy of the Scholar light-theme portfolio. It is a static HTML, CSS, and JavaScript website with hash-based navigation; it needs no package installation or build dependencies.

## Open the site locally

You can open `index.html` directly in a browser; a local server is not required for normal use. If Python 3 is installed and you want to test over HTTP, open PowerShell in this folder and run:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000/`. Stop the server with Ctrl+C.

## Update portfolio content

- Edit `src/content.js` to update profile details, education, experience, research records, GIS Skills, and organizational activities.
- Edit `src/app.js` to change page structure, routing, or interactions.
- Edit `styles.css` to adjust visual styling and responsive layouts.
- Keep website assets under `public/` and use relative website paths such as `public/assets/research/example/map.png` in content records.
- Research details use records and stable project slugs in `src/content.js`; update the relevant record and add its assets rather than duplicating content across pages.
- Replace the CV at `public/docs/Academic_CV.pdf` when you have an updated PDF. The site displays and downloads that file.

The `research-materials/` directory contains internal research notes and source documents for future editing. It is not referenced by the website and is excluded from deployment output. Do not copy it into a public web root unless you have reviewed each document for sharing.

## Check and build before sharing

To preview the Vercel build locally, run the following from the repository root in Git Bash with an empty or absent `dist/` directory.

```sh
mkdir -p dist && cp -R index.html styles.css src public dist/
py -m http.server 8000 --directory dist
```

Visit `http://localhost:8000/` to check the navigation, project pages, CV, and images.

## Publish online

On Vercel, import the repository with the root directory set to `./` and the framework preset set to Other. Leave build and output overrides disabled. `vercel.json` copies the site into `dist/` with `index.html` at the top level and preserves the `public/` paths used by the site.

This is a static site and can be hosted on GitHub Pages or another static host. Publish the contents of `dist/` as the site root. All internal page navigation uses hash routes (for example, `#/research` and `#/project/buffalo-residential-vacancy`), so no server-side router configuration is required. Use a production domain only after one has been selected.

## Project contents

- `index.html` and `styles.css` — site shell and design.
- `src/` — portfolio content and rendering logic.
- `public/` — published images, maps, PDFs, and favicon.
- `research-materials/` — internal source notes and research documents, kept out of generated website output.
- `vercel.json` — configures the static build and output directory.
