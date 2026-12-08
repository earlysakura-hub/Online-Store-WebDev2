# CPRG 306 Online Store - Phase 2

The active storefront is Vite React (src) with Express (server/index.cjs). The previous Next.js app is retained for reference.

Use Node 24 and npm ci. Create .env.local in the project root with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY from the team project. Only use a public client key. Never commit credentials.

Run npm run api and npm run dev in separate terminals. Vite proxies /api to 127.0.0.1:3001. For a local production preview, keep the API running, run npm run build and npm start. A deployed SPA needs an /api reverse proxy and history fallback.

GET /api/products and GET /api/products/:id are public. POST /api/products, PUT /api/products/:id and DELETE /api/products/:id require a verified bearer token and an admin profile. The server forwards the caller's token to Supabase. Products use release_date in the database. The original sample catalog is retained as reference only.

## Verification

npm test runs HTTP tests with simulated Supabase responses. npm run lint and npm run build check the active app. The live read returned an empty list at review time.

Read-only database review found public product reads, is_admin() checks on all three writes and own-profile or admin reads on profiles. The security definer function uses an empty search path and checks auth.uid() against public.profiles.role. No client profile write policy was present.

Before submission, verify a normal login cannot manage products. With a team admin account, create a disposable product, check search, details and cart, edit it, verify the update after refresh and remove only that test item. These live authenticated checks are pending.
