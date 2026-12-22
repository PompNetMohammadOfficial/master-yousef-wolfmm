import { spawn } from "node:child_process";

const base = "http://127.0.0.1:8788";
const request = (url, options = {}) => fetch(url, { ...options, signal: AbortSignal.timeout(8000) });
const child = spawn("./node_modules/.bin/wrangler", ["dev", "--config", "wrangler.wolf-staging.toml", "--ip", "127.0.0.1", "--port", "8788", "--log-level", "error"], { stdio: ["ignore", "pipe", "pipe"] });
let output = "";
child.stdout.on("data", (b) => { output += b.toString(); });
child.stderr.on("data", (b) => { output += b.toString(); });

async function waitForServer() {
  const until = Date.now() + 30000;
  while (Date.now() < until) {
    if (child.exitCode !== null) throw new Error("WOLF staging server exited early:\n" + output);
    try { const r = await request(base + "/"); if (r.status) return r; } catch {}
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  throw new Error("WOLF staging server did not start:\n" + output);
}
function assert(ok, message) { if (!ok) throw new Error(message + "\n" + output); }
try {
  const root = await waitForServer();
  const rootText = await root.text();
  assert(root.status === 200, "GET / must return HTTP 200; got " + root.status + " " + rootText.slice(0, 300));
  assert(/رمز|ورود|password|setup/i.test(rootText), "Fresh D1 database should show the initial setup/login screen");

  const setup = await request(base + "/api/setup-password", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ password: "WolfStagePass_2026!" })
  });
  const setupBody = await setup.text();
  assert(setup.status === 200, "Initial setup must return HTTP 200; got " + setup.status + " " + setupBody);
  const cookie = setup.headers.get("set-cookie")?.split(";")[0];
  assert(cookie?.startsWith("panel_session="), "Initial setup must issue panel_session cookie");

  const panel = await request(base + "/panel", { headers: { cookie } });
  const panelText = await panel.text();
  assert(panel.status === 200, "Authenticated panel must return HTTP 200; got " + panel.status);
  assert(panelText.length > 1000, "Authenticated panel response is unexpectedly empty");
  const visiblePanelText = panelText
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ");
  assert(visiblePanelText.includes("MASTER YOUSEF WOLF"), "Visible panel must carry MASTER YOUSEF WOLF identity");
  assert(!/ZEUS|زئوس/i.test(visiblePanelText), "Legacy ZEUS brand must not appear in visible panel text");
  const legacyUiBrand = /(?:ZEUS Panel|Install ZEUS Panel|زئوس|@ZEUS_PANEL_BOT|Zeus-Telegram-Proxy|Zeus-TG-Proxy|Zeus-Deployer-Token|Powered by Zeus Panel|github\.com\/panel-zeus\/Z-E-U-S)/i;
  const panelUiSurface = panelText.replace(/<!--[\\s\\S]*?-->/g, " ");
  assert(!legacyUiBrand.test(panelUiSurface), "No legacy brand, old support identity or old repository may remain in panel UI/attributes/scripts");
  assert(panelText.includes('name="apple-mobile-web-app-title" content="MASTER YOUSEF WOLF"'), "Mobile home-screen title must use WOLF identity");
  assert(panelText.includes("https://github.com/PompNetMohammadOfficial/-MASTER-YOUSEF-WOLF"), "Panel GitHub links must point to the WOLF repository");
  assert(!panelText.includes("github.com/panel-zeus/Z-E-U-S"), "Panel must not link to the old branded repository");
  assert(!panelText.includes("zeus-scanner.txt") && !panelText.includes("zeus-relay.sh") && !panelText.includes("copyScannerCode(") && !panelText.includes("curl -sL"), "Unverified remote shell commands must not be exposed in the WOLF panel");
  assert(panelText.includes("اسکن شبکه — MASTER YOUSEF WOLF"), "Scanner modal must show the safe WOLF notice");

  const manifestResponse = await request(base + "/manifest.json");
  const manifest = await manifestResponse.json();
  assert(manifest.name === "MASTER YOUSEF WOLF" && manifest.short_name === "MASTER WOLF", "PWA manifest must use WOLF identity");
  const iconResponse = await request(base + "/icon.svg");
  const iconText = await iconResponse.text();
  assert(iconResponse.status === 200 && iconText.includes("MASTER YOUSEF WOLF"), "PWA icon must use the WOLF logo");
  const serviceWorkerResponse = await request(base + "/sw.js");
  const serviceWorkerText = await serviceWorkerResponse.text();
  assert(serviceWorkerResponse.ok && serviceWorkerText.includes("master-yousef-wolf-pwa-cache-v1"), "PWA service worker cache must be versioned for WOLF");
  assert(!serviceWorkerText.includes("zeus-pwa-cache-v1"), "Old PWA cache identity must not be served");

  const loginPage = await request(base + "/");
  const loginHtml = await loginPage.text();
  const visibleLoginText = loginHtml
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ");
  assert(visibleLoginText.includes("MASTER YOUSEF WOLF"), "Setup/login screen must visibly show WOLF brand");
  assert(!/ZEUS|زئوس/i.test(visibleLoginText), "Setup/login screen must not display legacy product branding");

  const badLogin = await request(base + "/api/login", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ password: "incorrect-password" })
  });
  assert(badLogin.status === 401, "Wrong password must be rejected with HTTP 401; got " + badLogin.status);

  const goodLogin = await request(base + "/api/login", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ password: "WolfStagePass_2026!" })
  });
  assert(goodLogin.status === 200 && goodLogin.headers.get("set-cookie")?.includes("panel_session="), "Correct password must create a session");
  const authCookie = goodLogin.headers.get("set-cookie")?.split(";")[0];
  assert(authCookie?.startsWith("panel_session="), "Login response must include an authenticated session cookie");

  const userList = await request(base + "/api/users", { headers: { cookie: authCookie } });
  assert(userList.status === 200, "Authenticated user list must return HTTP 200; got " + userList.status);
  const userListBody = await userList.json();
  assert(Array.isArray(userListBody.users), "User list must return a users array");

  const createUser = await request(base + "/api/users", {
    method: "POST", headers: { "content-type": "application/json", cookie: authCookie },
    body: JSON.stringify({ username: "wolf_ci_test", limit_gb: 1, expiry_days: 30, ips: "127.0.0.1", tls: "on", port: "443", connection_type: "vless", auto_rotate_ip: 0 })
  });
  const createBody = await createUser.json();
  assert(createUser.status === 200 && createBody.success === true && createBody.user?.uuid, "User creation must persist a UUID; got " + JSON.stringify(createBody));

  const persistedList = await request(base + "/api/users", { headers: { cookie: authCookie } });
  const persistedBody = await persistedList.json();
  assert(persistedBody.users?.some((u) => u.username === "wolf_ci_test"), "Created user must appear in persisted D1 user list");

  const subscription = await request(base + "/sub/wolf_ci_test");
  const subscriptionText = await subscription.text();
  const decodedSubscription = Buffer.from(subscriptionText, "base64").toString("utf8");
  assert(subscription.status === 200 && decodedSubscription.includes("vless://"), "Subscription endpoint must return a VLESS configuration; got " + subscription.status + " " + subscriptionText.slice(0, 160));
  assert(decodedSubscription.includes("MASTER%20YOUSEF%20WOLF") || decodedSubscription.includes("MASTER YOUSEF WOLF"), "Subscription remark/title must use WOLF identity");
  const encodedProfileTitle = (subscription.headers.get("Profile-Title") || "").replace(/^base64:/, "");
  assert(Buffer.from(encodedProfileTitle, "base64").toString("utf8") === "MASTER YOUSEF WOLF", "VLESS profile title header must decode to WOLF identity");
  assert(!decodedSubscription.includes("ZEUS |") && !decodedSubscription.includes("@ZEUS_PANEL_BOT"), "Subscription must not expose legacy product branding");
  assert((subscription.headers.get("Profile-Title") || "").startsWith("base64:"), "Subscription response must set the WOLF profile title header");

  const feedResponse = await request(base + "/feed/wolf_ci_test");
  const feedText = await feedResponse.text();
  const feedDecoded = Buffer.from(feedText, "base64").toString("utf8");
  assert(feedResponse.status === 200 && feedDecoded.includes("vless://"), "The panel's actual /feed subscription route must return VLESS content");
  assert(feedDecoded.includes("MASTER%20YOUSEF%20WOLF") || feedDecoded.includes("MASTER YOUSEF WOLF"), "The /feed subscription must carry WOLF branding");
  assert(!feedDecoded.includes("@ZEUS_PANEL_BOT") && !feedDecoded.includes("ZEUS%20%7C"), "The /feed subscription must not expose legacy product labels");

  const statusResponse = await request(base + "/status/wolf_ci_test");
  const statusHtml = await statusResponse.text();
  const visibleStatusText = statusHtml
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ");
  assert(statusResponse.status === 200 && visibleStatusText.includes("MASTER YOUSEF WOLF"), "The public user status page must display WOLF branding");
  assert(!/ZEUS|زئوس/i.test(visibleStatusText), "The public status page must not display legacy branding");

  const yamlResponse = await request(base + "/yaml/wolf_ci_test");
  const yamlText = await yamlResponse.text();
  assert(yamlResponse.status === 200 && yamlText.includes("MASTER YOUSEF WOLF"), "Clash YAML profile metadata must use WOLF identity");
  assert(!yamlText.includes("@ZEUS_PANEL_BOT"), "Clash YAML must not expose the legacy bot name");

  const updateUser = await request(base + "/api/users/wolf_ci_test", {
    method: "PUT", headers: { "content-type": "application/json", cookie: authCookie },
    body: JSON.stringify({ limit_gb: 2, expiry_days: 45, ips: "127.0.0.1", tls: "on", port: "443", connection_type: "vless" })
  });
  assert(updateUser.status === 200 && (await updateUser.json()).success === true, "User update must persist through D1");

  const deleteUser = await request(base + "/api/users/wolf_ci_test", { method: "DELETE", headers: { cookie: authCookie } });
  assert(deleteUser.status === 200 && (await deleteUser.json()).success === true, "Disposable smoke-test user must be removable");

  const missingSub = await request(base + "/sub/no-such-user");
  assert(missingSub.status === 404, "Unknown subscription user must return HTTP 404; got " + missingSub.status);

  const logout = await request(base + "/api/logout", { method: "POST" });
  assert(logout.status === 200 && /Expires=Thu, 01 Jan 1970/i.test(logout.headers.get("set-cookie") || ""), "Logout must clear session cookie");

  console.log("PASS: WOLF local D1 runtime, setup/login, panel and public status branding, PWA manifest/icon, D1 user lifecycle, /feed VLESS, Clash YAML and logout.");
} finally {
  child.kill("SIGTERM");
}
