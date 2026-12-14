import assert from "node:assert/strict";
import { test } from "node:test";
import { createAnalytics } from "../.vitepress/theme/analytics.mjs";

const key = "codefend-docs-analytics-consent";
const id = "G-TEST123456";

function fixture({ saved, blockedStorage = false, production = true, origin } = {}) {
  const storage = new Map(saved === undefined ? [] : [[key, saved]]);
  const listeners = new Map();
  const scripts = [];
  const deletedCookies = [];
  const location = new URL(origin ?? "https://codefend.github.io/docs/");
  let reloads = 0;
  location.reload = () => reloads++;
  const document = {
    head: { appendChild: (script) => scripts.push(script) },
    createElement: () => ({}),
    get cookie() {
      return "codefend_docs_ga=one; _ga_TEST123456=two; other_cookie=keep";
    },
    set cookie(value) {
      deletedCookies.push(value);
    },
  };
  const browser = {
    location,
    document,
    localStorage: {
      getItem(name) {
        if (blockedStorage) {
          throw new Error("Storage blocked");
        }
        return storage.get(name) ?? null;
      },
      setItem(name, value) {
        if (blockedStorage) {
          throw new Error("Storage blocked");
        }
        storage.set(name, value);
      },
    },
    addEventListener: (name, callback) => listeners.set(name, callback),
    removeEventListener: (name) => listeners.delete(name),
  };
  const analytics = createAnalytics({ measurementId: id, production, browser });
  const events = () => (browser.dataLayer ?? []).map((args) => Array.from(args));
  return { analytics, browser, events, scripts, storage, listeners, deletedCookies, reloads: () => reloads };
}

function savedChoice(accepted, expires = Date.now() + 60_000) {
  return JSON.stringify({ accepted, expires });
}

test("SSR, missing IDs, development, and other sites leave analytics off", () => {
  assert.equal(createAnalytics({ production: true }).enabled, false);
  for (const options of [
    { production: false },
    { origin: "http://localhost:4173/docs/" },
    { origin: "https://codefend.github.io/other/" },
    { origin: "https://example.com/docs/" },
  ]) {
    const { analytics, scripts } = fixture(options);
    analytics.choose(true);
    analytics.start();
    assert.equal(analytics.enabled, false);
    assert.equal(scripts.length, 0);
  }
  const { browser } = fixture();
  for (const measurementId of [undefined, "", "invalid", "G-<script>"]) {
    assert.equal(createAnalytics({ production: true, browser, measurementId }).enabled, false);
  }
});

test("no tag or queued events before acceptance or after rejection", () => {
  const { analytics, scripts, events } = fixture();
  analytics.start();
  assert.equal(analytics.choice(), null);
  assert.deepEqual(events(), []);
  analytics.choose(false);
  analytics.start();
  assert.equal(analytics.choice(), false);
  assert.deepEqual(events(), []);
  assert.equal(scripts.length, 0);
});

test("acceptance loads Google once with automatic measurement and advertising denied", () => {
  const { analytics, scripts, events } = fixture({ saved: savedChoice(true) });
  analytics.start();
  analytics.start();
  analytics.choose(true);
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, `https://www.googletagmanager.com/gtag/js?id=${id}`);
  assert.deepEqual(events()[0], ["consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  }]);
  const config = events().find(([command]) => command === "config")[2];
  assert.notEqual(config.send_page_view, false);
  assert.equal(events().filter(([command]) => command === "event").length, 0);
  assert.equal(config.allow_google_signals, false);
  assert.equal(config.allow_ad_personalization_signals, false);
  assert.equal(config.cookie_path, "/docs/");
  assert.equal(config.cookie_domain, "none");
  assert.equal(config.cookie_update, false);
  assert.equal(config.cookie_expires, 180 * 24 * 60 * 60);
});

test("saved rejection, expired choices, and malformed storage do not load Google", () => {
  for (const saved of [savedChoice(false), savedChoice(true, Date.now() - 1), "broken", "null", JSON.stringify({ accepted: "yes", expires: Date.now() + 60_000 })]) {
    const { analytics, scripts } = fixture({ saved });
    analytics.start();
    assert.equal(scripts.length, 0);
  }
});

test("blocked storage stays off until consent, without breaking the choice", () => {
  const { analytics, scripts, reloads } = fixture({ blockedStorage: true });
  analytics.start();
  assert.equal(scripts.length, 0);
  analytics.choose(true);
  assert.equal(scripts.length, 1);
  analytics.choose(false);
  assert.equal(reloads(), 1);
});

test("withdrawal disables Google, clears this site's cookies, persists rejection, and reloads", () => {
  const { analytics, browser, storage, deletedCookies, reloads } = fixture();
  analytics.choose(true);
  analytics.choose(false);
  assert.equal(browser[`ga-disable-${id}`], true);
  assert.equal(JSON.parse(storage.get(key)).accepted, false);
  assert.equal(reloads(), 1);
  assert.ok(deletedCookies.some((value) => value.startsWith("codefend_docs_ga=")));
  assert.ok(deletedCookies.some((value) => value.startsWith("_ga_TEST123456=")));
  assert.ok(deletedCookies.every((value) => !value.startsWith("other_cookie=")));
});

test("a choice changed in another tab reloads with analytics disabled", () => {
  const { analytics, browser, listeners, reloads } = fixture();
  analytics.choose(true);
  listeners.get("storage")({ key });
  assert.equal(browser[`ga-disable-${id}`], true);
  assert.equal(reloads(), 1);
  analytics.dispose();
  assert.equal(listeners.size, 0);
});
