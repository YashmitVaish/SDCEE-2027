# SDCEE-2027
Website for Conference by Chemical Engineering Department, Thapar University

## Development

```bash
npm install
npm start       # dev server on http://localhost:3000
npm run build   # production build in ./build
```

## Deployment (Cloudflare Pages)

- Root directory: `/` (repo root)
- Build command: `npm run build`
- Build output directory: `build`

SPA routing is handled by `public/_redirects`.
