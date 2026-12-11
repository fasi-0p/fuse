<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Development

- This is a development project with no backwards compatibility requirements; existing data is disposable.
- Prefer data loss over complexity: never backfill, migrate, or preserve existing rows, and never spend effort keeping old data working. Every schema change means a clean slate.

## Database

- Only perform database schema pushes (`npm run db:push` / `drizzle-kit push`) to sync schema changes to the database.
- Never generate, create, or run database migrations (`drizzle-kit generate`, `drizzle-kit migrate`, or SQL migration files).

## DiceBear

- Always use DiceBear 10 (`@dicebear/core` and `@dicebear/styles`, or `https://api.dicebear.com/10.x/<style>/svg?seed=<seed>`).
- Never use pre-10 packages or APIs (`@dicebear/collection`, `@dicebear/<style>`, `createAvatar(...)`, `avatars.dicebear.com`, `9.x`, `radius` instead of `borderRadius`, or component options without the `Variant` suffix like `eyes` instead of `eyesVariant`).
- Instantiate avatars with `new Avatar(new Style(definition), { seed, ... })`.
