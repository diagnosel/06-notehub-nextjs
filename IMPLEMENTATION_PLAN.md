# NoteHub Next.js migration

Goal: complete homework 5 in a new `06-notehub-nextjs` project. Keep the previous homework unchanged.

## Requirements and decisions

- Use Next.js App Router, TypeScript, Axios, TanStack Query and CSS Modules.
- Keep the existing search, pagination, form validation, modal and mutations.
- Use the GoIT `hw-06` styles. Add only small layout and accessibility fixes.
- Add `/`, `/notes` and `/notes/[id]`, plus shared Header and Footer.
- Prefetch notes on the server. Hydrate the same query keys on the client.
- Add the required loading and error messages. Check prefetch failures because `prefetchQuery` does not throw errors.
- Put API functions in separate `lib/api/` modules and export them from `lib/api.ts`. This meets both API file requirements in the supplied text.
- Keep shared types in `types/note.ts`. Use `NEXT_PUBLIC_NOTEHUB_TOKEN` from an ignored local environment file.
- Use only the personal GitHub owner `diagnosel` and personal Vercel scope `zendaya` for publication.

## Work

- [x] Set up the Next.js package, TypeScript settings and scripts.
- [x] Move shared types, API functions and existing components.
- [x] Build the shared layout and home page with the required copy.
- [x] Add the notes server page and client interactions.
- [x] Add the details server page, client view and error handling.
- [x] Run formatting, lint, type and production build checks.
- [x] Check the real app on narrow and desktop viewports. Check loading, errors and missing notes with browser fixtures where needed.
- [ ] Save learning notes with actual verification results.
- [ ] Publish only after confirming personal destinations. Verify the real links.

## Review focus

Check empty search results, search after pagination, create/delete failures, direct details navigation, missing note IDs, hydration, long note text and small-screen overflow. Never delete existing notes during checks.
