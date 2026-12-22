# MASTER YOUSEF WOLF — Capability Migration Map

This document tracks a **non-destructive, independent implementation** of capabilities documented by the ZEUS project. It is not a copy or derivative of ZEUS source code. The destination Worker, authentication, KV namespace, Durable Object bindings, routes, and existing user records remain authoritative.

## Non-destructive rules

1. Do not delete or replace the existing Worker entry point, login/signup flow, session logic, routes, KV keys, Durable Object classes, or user records.
2. Add features behind isolated modules/routes and feature flags; preserve existing behavior when a feature is disabled.
3. Before any KV/D1 schema change, provide a backward-compatible migration and backup/restore test.
4. Never write secrets, tokens, admin passwords, or real user data into source files, logs, fixtures, or screenshots.
5. A feature is not complete because a button or UI panel exists. It must have a backend implementation, authorization, validation, persistence where needed, automated tests, and live smoke tests.
6. Do not deploy or mutate production data from a pull-request validation workflow.

## Feature parity checklist

| Capability area | Required WOLF behavior | Status |
|---|---|---|
| Protocol generation | VLESS, Trojan, Shadowsocks URI preview, Base64 subscription and Clash YAML serialization with validated input and isolated tests; node provisioning, health validation, QR and client import remain pending | URI preview implemented on PR branch; live runtime/client verification pending |
| Telegram WebProxy | Optional Worker-backed WebProxy with secret handling, usage limits, and health checks | Not implemented/verified |
| Region and placement | Region selection and explicit runtime placement configuration | Not implemented/verified |
| Single-location quick build | Select a location, test candidate endpoints, return the measured best candidate | Not implemented/verified |
| Multi-location users | Generate a combined subscription preview for up to 8 endpoints; persistent per-user location assignment remains pending | Preview implemented; persistent assignment/live tests pending |
| Endpoint rotation | Health-based replacement and scheduled rotation with rollback | Not implemented/verified |
| ECH and DNS | Configurable ECH modes and DNS transport options with compatibility checks | Not implemented/verified |
| TLS fragmentation | Validated fragmentation presets and per-user settings | Not implemented/verified |
| Operator presets | Optional operator/gaming presets; no claims of bypass or guaranteed connectivity | Not implemented/verified |
| Client fingerprint settings | Explicit client compatibility profiles with safe defaults | Not implemented/verified |
| User quotas | Traffic, expiry, request, and concurrent-IP limits enforced server-side | Not implemented/verified |
| First connection expiry | Start expiry only after a securely recorded first successful connection | Not implemented/verified |
| Quota reset | Scheduled reset with idempotency and audit records | Not implemented/verified |
| Bulk user operations | Search, filter, activate, disable, reset, and delete with confirmation and authorization | Not implemented/verified |
| Direct config toggle | Per-user enable/disable control enforced by subscription output | Not implemented/verified |
| Worker/D1 usage monitoring | Real usage data and provider-limit warnings; never fabricated counters | Not implemented/verified |
| Latency diagnostics | Separate client-to-Worker and Worker-to-target measurements | Not implemented/verified |
| Security alerts | Detect abnormal loops and suspicious request patterns without exposing secrets | Not implemented/verified |
| Backup/restore | Encrypted/export-safe backup, restore validation, and documented rollback | Not implemented/verified |
| Subscription formats | Base64, Clash/Sing-box YAML, QR, and correct subscription headers | Not implemented/verified |
| Themes and accessibility | AMOLED/dark/light/grayscale, reduced motion, responsive mobile layout | Partially present in WOLF CSS; runtime review required |
| PWA | Installable manifest, icons, offline-safe shell, and update strategy | Not implemented/verified |
| Telegram automation | WOLF-branded bot workflows for setup and notifications with scoped tokens | Not implemented/verified |
| SOCKS5 relay | Optional independently implemented relay deployment helper with security hardening | Not implemented/verified |
| Cloudflare deployment | Reproducible Worker/Pages builds, environment validation, preview and production smoke tests | Worker validation and Cloudflare Pages branch preview pass on current PR head; production smoke tests pending |

## Current additive implementation in the WOLF PR branch\n\n- Added `modules/wolf-manage-page.js`, a mobile-friendly admin page at `/_my/manage`.
- Added an admin-only protocol preview for VLESS, Trojan, and Shadowsocks, Base64 subscription output, Clash YAML serialization, and up to 8 combined endpoint locations, with hostname, port, UUID, password, TLS, SNI, and WebSocket input validation. It does not create nodes, rotate endpoints, or claim connectivity.\n- Added `modules/wolf-capability-routes.js` with admin-gated detail/update/reset-usage/bulk-status endpoints, usage summary, ticket handling, and a read-only KV health probe. The usage summary reports persisted `panel_users.used` counters only; it is not a live network-traffic or provider-egress measurement.
- Added browser-side backup encryption (PBKDF2-SHA-256 + AES-256-GCM) before downloading the authenticated JSON export; the passphrase is never sent to the Worker.\n- `scripts/repair-worker.js` injects these additions into the existing Worker router and dispatches the management page without changing the Worker entry point.\n- `scripts/verify-wolf.js` checks that the new modules, route guards, encrypted backup, bulk controls, and Pages build command are present.
- `scripts/build-pages.js` creates a WOLF static entry page for common Pages output folders while keeping the actual admin application on the existing Worker.\n- User records are updated in place. UUID, subscription token, account identity, existing KV keys, and existing routes are not replaced. No delete endpoint was introduced.\n- This is not yet a full ZEUS capability match: node provisioning, location health/failover, ECH/fragmentation, QR serializers, PWA, real latency/traffic monitoring, quota enforcement parity, and validated restore still require implementation and tests.\n\n## Implementation order

### Phase 0 — Baseline and preservation
- Capture current Worker routes, bindings, KV key patterns, auth/session behavior, and deployment settings.
- Add regression tests for existing login, signup, session persistence, subscription retrieval, and admin authorization.
- Verify backup and restore before changing any persistent schema.

### Phase 1 — Core account and subscription features
- Implement server-enforced quotas, expiry, first-connection activation, IP/device limits, and safe bulk operations.
- Add protocol generation and subscription serializers behind the existing authorization model.
- Test QR and client import outputs against known-good parsers.

### Phase 2 — Network and diagnostics
- Add location selection, candidate health checks, region controls, ECH/DNS options, and fragmentation presets as isolated modules.
- Never display a candidate as healthy unless a real test completed.
- Provide timeouts, rate limits, caching, and rollback for rotation.

### Phase 3 — Operations and client experience
- Add usage monitoring from actual provider/account data, diagnostics, backup/restore, PWA, accessibility, and WOLF Telegram automation.
- Ensure all admin actions are permission-checked and audited.

## Deployment account verification blocker

- The Worker configuration in `wrangler.toml` currently specifies account ID `90b167a62cd32cbadc577515649e328d` and KV namespace `2201c97b22f246af9863c188eac94658`.
- The Cloudflare Pages GitHub check links to account `c928add6dbc281ff05f06c9ba7703aef`.
- These may intentionally be separate Cloudflare accounts, but this has not been verified. Do not change the Worker account ID or deploy to production until the owner confirms the Worker account, KV ownership, and Pages project account are intentionally configured this way.

## Release gate

A release is eligible only when:
- existing auth/session and user-data regression tests pass;
- each new feature has backend and UI tests;
- Worker build and Cloudflare Pages build both pass;
- staging smoke tests pass for signup, login, persistence, user management, subscription/QR output, and client import;
- production deployment is explicitly approved and post-deploy health checks pass.

**Current verified state (2026-12-22):** On current PR head `1d45534ccc052d525e185e52f9de73b1e99372e8`, GitHub Actions worker-build passed. The log records 21 isolated capability-route tests passing, static verification passing, Pages static output generation, and Wrangler dry-run passing. Cloudflare's GitHub check reports the branch Pages preview deployed successfully: `https://wolf-owner-branding-and-cont.master-yousef-wolf.pages.dev`. This is a preview deployment, not a production Worker release. The live Worker endpoint could not be independently reached through the available verification path; login/session persistence, production KV, live traffic, restore, and V2RayNG import/connectivity remain unverified. PR #26 remains open and draft; `main` and production KV were not modified.
