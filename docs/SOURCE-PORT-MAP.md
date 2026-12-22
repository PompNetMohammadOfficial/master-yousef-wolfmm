# Source-to-destination port map

Source: https://github.com/pukalohiweg14-afk/-MASTER-YOUSEF-WOLF
Destination: https://github.com/PompNetMohammadOfficial/-MASTER-YOUSEF-WOLF

## File-by-file mapping

| Source file | Destination file | Porting decision |
|---|---|---|
| `panel-silence-worker.js` | `panel-silence-worker.js` | The application Worker remains the destination's core. The source behavior is retained; destination WOLF branding is layered onto the rendered login/dashboard UI by the controlled repair step and `branding/wolf-ui.css`. |
| `wrangler.toml` | `wrangler.toml` | Runtime configuration and the existing shared KV namespace / Durable Object binding are retained. The Worker name and public URL are set to the destination deployment. Runtime credentials are not committed. |
| `update_kv_branding.py` | `scripts/update-kv-branding.py` | Rewritten to use environment variables, dry-run by default, explicit `--apply`, and read-back verification. It preserves the source announcement, both support contacts, and Telegram bot Worker URL update. It does not overwrite the panel password or user data. |
| `.gitignore` | `.gitignore` | Expanded to ignore local secrets, Wrangler state, virtual environments, and generated files. |
| `README.md` | `README.md` | Rewritten for the destination WOLF branding, deployment, and security model. The exposed password and tokens from the source README are intentionally omitted. |

## Destination-only files retained

The destination's WOLF logo and banner, CSS design layer, repair and verification scripts, install guide, security notice, example environment files, package manifest, and GitHub Actions workflows are retained.

## Data and deployment safety

- The destination Wrangler configuration points to the same KV namespace ID as the source, preserving the existing KV data path.
- Do not copy the source's exposed Cloudflare API token, Telegram bot token, UUID, or panel password.
- Rotate any credential that was ever real and publicly committed.
- The KV updater is read-only unless `--apply` is explicitly supplied.
- GitHub build validation is not a production deployment or an end-to-end login/client test.

## Live verification still required

After a new Cloudflare token is installed as the `production` GitHub Environment secret `CLOUDFLARE_API_TOKEN`, run the manual production workflow with confirmation set to `yes`. Verify the deployed Worker URL, login, persisted sessions, user creation, subscriptions, QR/subscription output, and a real V2RayNG client connection before declaring the migration fully live.
