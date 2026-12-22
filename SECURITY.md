# Security notice | هشدار امنیتی

## Immediate actions required

The repository has historical public content on the `wolf-redesign` branch that includes a panel login password in documentation. Treat that password as compromised. Change the panel administrator password in the live application immediately. Do not reuse the exposed value.

Older branch documentation also describes a Cloudflare API token embedded in a Python script. Verify whether that token was ever real or used. If it was, revoke it in Cloudflare and issue a new least-privilege token. Rotate the Telegram bot token and any UUID or other credential that was ever committed as a real value.

This repository's current `main` branch has `.env.example` and `.dev.vars.example`; both are templates, not proof that runtime secrets are configured. The tracked `wrangler.toml` contains deployment identifiers and public configuration. Do not place API tokens, bot tokens, passwords, or private keys in `[vars]`.

## Required secret handling

- Production Worker secrets must be set with Wrangler, for example `npx wrangler secret put TG_BOT_TOKEN`.
- Local values belong in the ignored `.dev.vars` file.
- Never commit `.env`, `.dev.vars`, real passwords, access tokens, or private keys.
- After rotation, inspect Git history and all active branches. Deleting a value from the current file does not remove it from old commits.

## Verification status (2026-12-16)

- Public repository files and branches were inspected.
- The legacy exposed panel password has **not** been rotated by this repository change.
- Cloudflare credentials have **not** been revoked or rotated here.
- No production Worker deployment was performed.
- No live login, subscription, QR, traffic, or Telegram functional test was performed.
- Do not describe the panel as security-cleared or production-verified until those actions are completed.
