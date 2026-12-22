# Imported Worker core

This file is an unchanged source snapshot from its original upstream project at commit `ce47d3b0b859c0a7ebceb582a16802eebccf2009`. Its source and original notices are preserved. The user-facing product identity in this repository is MASTER YOUSEF WOLF and is applied by `wolf-branded-worker.js`; do not edit the imported core to change presentation.

## Runtime boundary
- The imported core requires a Cloudflare D1 binding named `DB` and uses relational `users` and `settings` tables.
- The WOLF production Worker continues to use its existing KV binding and Durable Object. It is not replaced by this core.
- The isolated staging runtime uses `wrangler.wolf-staging.toml` and `migrations/wolf/0001_init.sql`.
- Keep staging D1 separate from all production data.
- The response adapter is responsible for WOLF-only visible branding, PWA identity, subscription labels and safe removal of unverified remote shell commands.

## Source provenance
Original source snapshot: https://github.com/panel-zeus/Z-E-U-S/blob/ce47d3b0b859c0a7ebceb582a16802eebccf2009/Source.js
