# MASTER YOUSEF WOLF — staging and deployment

This is a separate WOLF-branded Worker. It uses its own D1 database and does not replace or bind the existing production WOLF Worker, KV namespace, or LiveCounter Durable Object.

## Deploy from GitHub Actions
1. Merge the reviewed WOLF staging PR into `main`.
2. In GitHub, open **Actions** → **Deploy MASTER YOUSEF WOLF staging**.
3. Choose **Run workflow** and set `confirm_staging` to `yes`.
4. The workflow uses the existing `CLOUDFLARE_API_TOKEN` secret in GitHub Environment `production`. The token must be scoped to the Cloudflare account whose ID is in `wrangler.wolf-staging.toml`, with **D1: Read + Edit** and **Workers Scripts: Edit** permissions. The workflow verifies token status and D1 access without requiring the broader Account Settings: Read permission. Keep the token only in GitHub Environment `production` as `CLOUDFLARE_API_TOKEN`; never commit it or paste it into chat.
5. The workflow automatically finds or creates the dedicated D1 database `master-yousef-wolf-staging`, applies the migration, deploys only the staging Worker, and checks its root page, manifest, icon, and visible WOLF identity.
6. The deployed staging URL and test result appear in the Actions run summary/log.

The workflow is manual and requires the explicit `yes` confirmation. It does not deploy the production Worker configured by `wrangler.toml`, does not modify production KV/DO data, and does not write the D1 ID or temporary config into the repository. The all-zero D1 ID in `wrangler.wolf-staging.toml` is a deliberate placeholder; the workflow generates a temporary config with the real ID at runtime.

## Verified in CI before deployment
- Local disposable D1 migration.
- Initial password setup and wrong/correct login.
- Authenticated panel access.
- D1 user create/list/update/delete.
- VLESS subscription generation and profile title.
- Clash YAML profile branding.
- Logout and session clearing.
- WOLF-only visible panel/login branding, PWA manifest and icon.
- Removal of unverified remote shell/scanner commands from the UI.
- Separate Wrangler dry-run for the WOLF staging Worker and the existing WOLF Worker.

## Not yet verified
- A live Cloudflare staging deployment until the manual workflow is run.
- Import into V2RayNG and real network connectivity through a live server.
- Optional Telegram proxy, node provisioning, external account APIs and production secrets.

A successful CI run or Wrangler dry-run is not a live deployment and does not prove V2RayNG network connectivity.

## Safety boundary
- Production remains configured by `wrangler.toml`.
- Staging uses a new isolated D1 database and does not bind production KV or the production Durable Object.
- Do not point production traffic at staging. Complete the live V2RayNG test before considering the migration finished.
