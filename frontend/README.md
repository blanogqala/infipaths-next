# InfiPaths — enhanced new prototype

React / TypeScript / Tailwind CSS / Vite + Express. This is the newly uploaded prototype, enhanced with the existing InfiPaths branding, responsive illustrated authentication and nine-item floating navigation.

## Run locally

Use a Node.js version compatible with the supplied dependency versions (Node 22.12+ or a supported newer version). In the extracted project folder:

```bash
npm install
npm run dev
```

Open http://localhost:3000. The Express development server also serves Vite. A standalone Vite preview does not provide the mentor/report API routes.

Optional: copy `.env.example` to `.env` and configure a Gemini key only on the local server. Never commit the key. Use the no-key fallback for demonstrations and fictional data only. The original dependency manifest and Bun lockfile are preserved; installation and compilation need verification.

```bash
npm run lint
npm run build
```

See [enhancement notes](docs/ENHANCEMENT_NOTES.md) for test steps and current limitations. The existing live website is unchanged; deployment requires a separate plan for the Express API and secure authentication.
