# New Wave content and admin

## Admin sign-in

- Open `/studio` on the deployed New Wave website. The legacy `/admin` address redirects there.
- Sanity Studio uses Sanity's own sign-in and project membership. Add each authorized administrator in the New Wave project in Sanity Manage, and assign the appropriate Editor or Administrator role.
- A Sanity account alone does not grant access to this project. People who are not project members cannot edit its content.
- The dataset is public so the website can read published content without a secret in browser code. Drafts and write access remain behind Sanity's authenticated Studio.

## Routes and Cloudflare

The app is a React/Vite single-page app served as Cloudflare Worker static assets. Cloudflare's SPA fallback returns `index.html` for `/studio` and its nested Studio routes; the app then mounts Sanity Studio for the entire `/studio/*` path. `sanity.config.ts` and `sanity.cli.ts` both set the Studio base path to `/studio`.

Previously, the app mounted Studio only on the exact `/studio` path and the Sanity configuration had no `/studio` base path. That left the embedded router and application route out of sync, which could send navigation back to the homepage. Both sides now use the same path, including nested Studio routes.

If the project or dataset changes, set these optional Cloudflare build variables to match `sanity.config.ts`:

- `VITE_SANITY_PROJECT_ID` (defaults to `o9wcuk9w`)
- `VITE_SANITY_DATASET` (defaults to `production`)

No Sanity API token is required by the public site, and no write token belongs in Vite variables or source control.

## Sanity CORS

For sign-in from the embedded Studio, add this exact origin in Sanity Manage → project → Settings → API settings → CORS Origins, with **Allow credentials** enabled:

`https://new-wave-website.nueljones.workers.dev`

Add the local development origin separately when using the embedded Studio locally, for example `http://localhost:5173`. Do not use a wildcard origin.

## Content workflow

Open Homepage or About page from the Studio's pinned navigation, or use the lists for Shop products, Events, Sound & music, Artists, and Editorial. Images are uploaded through Sanity. Editors use Sanity's normal draft and Publish workflow; only published documents are queried by the public website.

The homepage supports hero text, imagery, button label/destination, and featured artist, release, and event references. The public pages read products (including image, description, price and currency), events, music releases/links, artist profiles, About story/values, and Editorial records from the `production` dataset. The original on-brand sample copy remains as a fallback until real content is published.

The public app fetches content on load, when the visitor returns to the tab, and every 60 seconds. Sanity's CDN may take a short time to reflect a new Publish action.

## Local commands

```sh
npm install
npm run dev
npm run build
```

`npm run studio:dev` runs Sanity's separate local Studio server. The embedded Studio is served through the Vite app at `/studio`.

## Scope

This connection covers editorial content and published display only. Product checkout, inventory, payments, shipping, event ticket sales, artist submissions, and newsletter delivery still need separate operational integrations. Never store those provider secrets in Sanity documents, browser storage, or committed source.
