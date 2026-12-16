# Developer Resources

A free, static REST-style API of resources for developers of all levels, hosted on GitHub Pages.

## Endpoints (GET)
- `/api/v1/resources.json`
- `/api/v1/categories.json`
- `/api/v1/category/<name>.json`
- `/api/v1/level/<beginner|intermediate|advanced>.json`
- `/api/v1/tags.json`
- `/api/v1/tag/<name>.json`
- `/api/v1/index.json` (list of endpoints)

Live site: https://hanzlabaig-dev.github.io/developer-resources-api/

## Run locally (Node 20+, no installs)
    npm test
    npm run build
    python -m http.server -d dist 8000   # open http://localhost:8000

## Deploy
Repository Settings > Pages > Source: **GitHub Actions**, then push to `main`.

## Show the widget on DEV
The home page is a single self-contained mission box.
1. Open the live site, view source, copy everything.
2. DEV organization settings > Pages > Embedded HTML Pages (Sandboxed). Create a page with slug `resources` and paste.
3. In a post or page: `{% embed /devengers/embed/resources 360 %}`

This needs the feature to be available to your organization and an admin (or authorized page manager).

## How it works
    data/resources.json -> validate.js -> build.js -> dist/ -> GitHub Pages

See CONTRIBUTING.md to add a resource.
