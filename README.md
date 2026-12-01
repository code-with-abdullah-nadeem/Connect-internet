# connectinternettv.us

Static copy of the production build (React + Tailwind, originally built with Hostinger Horizons).

- `index.html`, `index-*.js`, `index-*.css` - original compiled bundle, unmodified
- `vercel.json` - SPA rewrites (`/privacy`, `/terms`) and the ZIP checker endpoint
- `api/zip-coverage.js` - replaces Hostinger's database for the ZIP availability checker; fill `ROWS`
