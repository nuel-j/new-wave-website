# New Wave website

> Current implementation checkpoint · 2026-12-02

## Current implementation

- React, TypeScript, and Vite app deployed as Cloudflare Worker static assets.
- Sanity project `o9wcuk9w`, dataset `production`; authenticated Sanity Studio is mounted at `/studio`.
- `/admin` redirects to `/studio`. Sanity's own account sign-in and project membership control who can edit; the app does not keep admin credentials in the browser.
- Published Sanity content feeds the public homepage, About, Artists, Shop products (including image, description, and price), Events, Sound/Music, and New Wave editorial. Empty content uses the existing prototype fallback until real documents are published.
- Homepage and About singleton documents are pinned in Studio; other content types use Sanity's standard draft/publish workflow.

See [`docs/SANITY_SETUP.md`](docs/SANITY_SETUP.md) for required Sanity access and CORS setup. The production dataset currently has no published content, so an authorized editor must add and publish the actual site content.

The content CMS is wired; commerce checkout/payments, ticket checkout, inventory, audio playback, newsletter delivery, and artist submissions still need provider-backed integrations and credentials. The previously discussed visual redesign remains a separate next phase and is not included in this checkpoint.

Build locally with `npm install` and `npm run build`.

> Version 1.3 · 2026-11-18 · Source of truth for the website project

New Wave is a lifestyle and culture brand whose website should let visitors feel its calm, relaxed, uplifting beach energy. It is not tied to Lagos or any specific location. The website should feel like a playful coastal club and independent culture publication: retro-futurist digital nostalgia, anime-inspired 3D character art, and a blue-led palette capped at five colors.

## Direction already agreed

- Voice and feeling: calm, relaxed, uplifting, warm, lively, welcoming, curious, creative, playful.
- Visual world: aquatic/surf theme; retro-futurist and digitally nostalgic; anime-inspired 3D.
- Palette: blue base; no more than five colors.
- Persistent visual: a surfer character/background that remains present across the experience while staying performant.
- Navigation: **Home, Shop, Events, Sound/Music, Artists, About, New Wave**.
- The **New Wave** section covers Editorial, Photography, Interviews, and Culture.
- Never use the label “Journal”.
- All sections and business functions should work at launch. The owner's stated functional priorities are shop checkout, music, artist submissions, and newsletters; events/tickets and other sections must also be functional.
- The surfer guide is a three-dimensional female character with a bubbly but cool personality. She can guide visitors and settle into a small, unobtrusive idle pose. Her name must be changeable in the admin panel.
- The pixel-art aesthetic may influence selected details but should not dominate or become visually blinding.
- Editorial, Photography, Interviews, and Culture are interactive subsections within one New Wave destination, revealed through polished nested/button interactions.
- The owner will supply color concepts. Logo options were previously shared, but are not present in the recovered local files or accessible preview; retrieve them before choosing.
- The requested review is a shareable preview suitable for showing clients.

## Owner discovery answers (2026-11-18)

The website's purpose is to express a calm, relaxed lifestyle and culture vibe that makes visitors feel they can leave their worries behind while still feeling inspired to keep going. It is not associated with Lagos. Everything should be functional for launch; no visual-only modules are accepted as final functionality. The owner authorizes the use of their client's content and says the client has permission for all supplied materials. Technical stack and hosting may be chosen for speed and maintainability, subject to later revision. No logo choice, color concepts, external reference sites/images, platform accounts, or operational credentials were available in this workspace at the time of the answers.

## Prior work recovered

The earlier project was prototyped in MagicPath as “New Wave - Website Prototype” (project ID `465104457697488896`), component “New Wave multi-page prototype” (ID `465104552639729664`, generated name `brightly-moon-1445`). Its first successful build produced revision `465104552639729665` and a share route at [designs.magicpath.ai/v1/brightly-moon-1445](https://designs.magicpath.ai/v1/brightly-moon-1445). That initial preview was verified at the time; its current availability has not been checked.

The recovered first prototype had seven interactive page states (Home, Shop, Events, Sound, Artists, New Wave, About), a pixel-art sunset/ocean panel, moving ticker, editorial cards, and an optional minimisable guide character. Its sample content was illustrative and needs owner review before launch. A later surfer/timeline redesign and sprite artwork were saved locally but the later revision was not uploaded or publicly verified.

Recovered local source and artwork from the previous workspace:
- `work/newwave-ocean/src/components/generated/NewWaveMultiPagePrototype.tsx`
- `work/newwave-ocean/src/components/generated/NewWaveMultiPagePrototype.css`
- `work/newwave-magicpath/build/src/components/generated/NewWaveMultiPagePrototype.tsx`
- `work/newwave-magicpath/build/src/components/generated/NewWaveMultiPagePrototype.css`
- `work/newwave-magicpath/build/assets/newwave-surf-sprites.png`
- Additional recovered files include `src/App.tsx`, `src/index.css`, sprite WebP previews, and MagicPath component archives. These live outside this repository until deliberately imported.

Known prior preview content includes Lagos coordinates, named example artists, and dated event listings. Treat those as prototype copy, not confirmed business facts.

## Fastest safe path

Use the empty `nuel-j/new-wave-website` repository as the project home. Reuse and adapt the recovered prototype and sprite art after checking the actual files; preserve the established direction and replace illustrative facts with confirmed content. Decide the implementation stack and page/content model from the available source and constraints, then build and run locally, verify desktop and mobile rendering and navigation, and only then present the preview/screenshots for finishing decisions.

## Current state

- Repository selected: `nuel-j/new-wave-website` (public, empty at discovery, writable).
- `nuel-j/ai-security-lab` is a separate security project and is not the website repository.
- Project memory, decisions, and backlog are recorded in `docs/DECISIONS.md` and `docs/BACKLOG.md`.
- First interactive website prototype has been built in MagicPath (component revision `465113707945541632`) and its source is mirrored under `prototype/components/generated/`.
- The first build now has seven section states, nested New Wave subsections, responsive layout, newsletter interaction, product preview interactions, and a persistent native surfer-girl assistant with expression states and section-aware prompts. Real commerce, ticketing, music playback, artist submissions, and newsletter delivery remain integration work; current UI labels those functions as pending/preview.
- Older conversation history beyond the supplied reference preview was not retrievable in this session; the summary above uses available project memory and recovered local files.


### Assistant interaction direction
The surfer-girl guide now follows a modern Clippy-inspired interaction model: a persistent animated character presence, delayed first greeting, contextual prompts on navigation, an optional speech bubble that can be dismissed, and tap-to-reopen behaviour. The character gently floats and reacts to pointer hover; reduced-motion preferences are respected. It should be helpful and expressive without repeatedly interrupting visitors. MagicPath revision: `473782678743826432`.
