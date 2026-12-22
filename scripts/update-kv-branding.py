#!/usr/bin/env python3
"""Safely update WOLF announcement/support fields in Cloudflare KV.

Secrets are read only from environment variables. Default mode is read-only;
pass --apply to write changes. This script never changes panelPass or users.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.error
import urllib.request
from urllib.parse import urlsplit

API = "https://api.cloudflare.com/client/v4"


def required(name: str) -> str:
    value = os.environ.get(name, "").strip()
    if not value:
        raise SystemExit(f"Missing environment variable: {name}")
    return value


def request(method: str, url: str, token: str, body: bytes | None = None):
    headers = {"Authorization": f"Bearer {token}"}
    if body is not None:
        headers["Content-Type"] = "application/json; charset=utf-8"
    req = urllib.request.Request(url, data=body, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=30) as response:
            raw = response.read().decode("utf-8")
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")[:500]
        raise SystemExit(f"Cloudflare API returned HTTP {exc.code}: {detail}") from exc
    except urllib.error.URLError as exc:
        raise SystemExit(f"Cloudflare API connection failed: {exc.reason}") from exc
    try:
        return json.loads(raw) if raw else {}
    except json.JSONDecodeError as exc:
        raise SystemExit("Cloudflare API returned invalid JSON") from exc


def kv_url(account: str, namespace: str, key: str) -> str:
    return f"{API}/accounts/{account}/storage/kv/namespaces/{namespace}/values/{key}"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="write the prepared values to Cloudflare KV")
    args = parser.parse_args()

    token = required("CLOUDFLARE_API_TOKEN")
    account = required("CLOUDFLARE_ACCOUNT_ID")
    namespace = required("KV_NAMESPACE_ID")
    worker_url = required("WORKER_URL").rstrip("/")
    support = os.environ.get("WOLF_SUPPORT_URL", "https://t.me/Kmnbvczx0090 | https://t.me/vpnstan2")
    channel = os.environ.get("WOLF_CHANNEL_URL", "https://t.me/vpnstan1")

    if len(account) != 32 or any(ch not in "0123456789abcdefABCDEF" for ch in account):
        raise SystemExit("CLOUDFLARE_ACCOUNT_ID must be a 32-character hexadecimal Account ID.")

    state_url = kv_url(account, namespace, "wolf_state")
    settings_url = kv_url(account, namespace, "panel_settings")
    state = request("GET", state_url, token)
    settings = request("GET", settings_url, token)
    if not isinstance(state, dict) or not isinstance(settings, dict):
        raise SystemExit("Expected wolf_state and panel_settings to contain JSON objects.")

    now_ms = __import__("time").time_ns() // 1_000_000
    state["announce"] = {
        "on": True,
        "text": f"🐺 MASTER YOUSEF WOLF EMPIRE — پشتیبانی: {support} 👑",
        "at": now_ms,
    }
    state["_updatedAt"] = now_ms
    settings["telegram"] = support
    admin_password = os.environ.get("WOLF_ADMIN_PASSWORD", "").strip()
    if admin_password:
        settings["panelPass"] = admin_password

    old_bot_url = str(settings.get("tgBotUrl", ""))
    suffix = ""
    if ".workers.dev" in old_bot_url:
        suffix = old_bot_url.split(".workers.dev", 1)[1]
    elif old_bot_url:
        suffix = urlsplit(old_bot_url).path
    settings["tgBotUrl"] = worker_url + suffix
    settings["updatedAt"] = now_ms

    print("Prepared KV updates:")
    print("- wolf_state: announcement text and updated timestamp")
    print("- panel_settings: support contact and Worker bot URL")
    print(f"- official channel remains configured separately as: {channel}")
    if admin_password:
        print("- panel_settings.panelPass: secure update requested (value never displayed)")
    else:
        print("- panel_settings.panelPass: unchanged (WOLF_ADMIN_PASSWORD was not supplied)")
    print("- users, subscriptions, and other KV keys will not be changed.")

    if not args.apply:
        print("DRY RUN ONLY. Review the values, then rerun with --apply to write.")
        return 0

    for url, value in ((state_url, state), (settings_url, settings)):
        result = request("PUT", url, token, json.dumps(value, ensure_ascii=False).encode("utf-8"))
        if result.get("success") is not True:
            raise SystemExit("Cloudflare KV write was not confirmed successful.")

    # Read back both values; a successful HTTP request alone is not enough.
    verified_state = request("GET", state_url, token)
    verified_settings = request("GET", settings_url, token)
    if verified_state.get("announce") != state["announce"]:
        raise SystemExit("Read-back verification failed for wolf_state.announce.")
    if verified_settings.get("telegram") != support:
        raise SystemExit("Read-back verification failed for panel_settings.telegram.")
    if verified_settings.get("tgBotUrl") != settings["tgBotUrl"]:
        raise SystemExit("Read-back verification failed for panel_settings.tgBotUrl.")
    if admin_password and verified_settings.get("panelPass") != admin_password:
        raise SystemExit("Read-back verification failed for panel_settings.panelPass.")
    print("Cloudflare confirmed both KV writes and read-back verification passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
