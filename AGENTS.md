# template-web

Next.js app router with Supabase Auth and one Postgres table guarded by RLS. Public values come from the environment; secrets are never baked in.

## Testing

- Vitest covers logic with real behaviour and edge cases, currently `appName` precedence. Keep it small and do not test framework wiring.
- Playwright covers the journeys that must not break: signed-out home, `/dashboard` redirect, an installable manifest, and service worker registration. Add a spec there when a user-visible flow changes.
- Never point a test at the live Supabase project. Flows that need a session are checked by hand against a real account, or covered by setup that provisions its own database.
- Do not mock your own modules. Stub only boundaries outside your control, such as a third-party HTTP call.
- The manifest and page title are prerendered, so `NEXT_PUBLIC_APP_NAME` is fixed at build time; a test that asserts the name must build with the variable set.

## Acceptance

- Walk local steps with `NEXT_PUBLIC_APP_NAME` set at build time and `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` set, then `pnpm start` on `http://127.0.0.1:3000`; without the Supabase variables every request throws from `src/proxy.ts`.
- Flows that need a session are checked by hand against a real account, or covered by setup that provisions its own database; never point a test or scripted walk at the live Supabase project. Record a step that needs the live project as `unverified`.
- User-visible flow changes are covered by extending Playwright (`e2e/`); note those steps as covered by the spec and walk only what it cannot cover.

## UI

- Components live in `src/components/ui` and come from shadcn/ui. Add one with `pnpm exec shadcn add <name>`; the CLI version is pinned in `package.json`.
- Those files export several components each, which is the one exception to the one-export rule. Editing them is fine, but re-running `add` overwrites the file.
- Design tokens are CSS variables in `src/app/globals.css`. Dark mode follows `prefers-color-scheme`; there is no class toggle.

## Commands

- `pnpm format` and `pnpm format:check`
- `pnpm lint`
- `pnpm test:unit`
- `pnpm build`, then `pnpm test:e2e`
