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
    title: "Codefend",
    referrer: "https://example.com/search?private=value#fragment",
    head: { appendChild: (script) => scripts.push(script) },
    createElement: () => ({}),
    addEventListener: (name, callback) => listeners.set(name, callback),
    removeEventListener: (name) => listeners.delete(name),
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
        if (blockedStorage) throw new Error("Storage blocked");
        return storage.get(name) ?? null;
      },
      setItem(name, value) {
        if (blockedStorage) throw new Error("Storage blocked");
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
  analytics.pageView();
  assert.equal(analytics.choice(), null);
  assert.deepEqual(events(), []);
  analytics.choose(false);
  analytics.start();
  assert.equal(analytics.choice(), false);
  assert.deepEqual(events(), []);
  assert.equal(scripts.length, 0);
});

test("saved acceptance starts once, with advertising denied", () => {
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
  assert.equal(config.send_page_view, false);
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

test("page navigation counts once and excludes query strings and fragments", () => {
  const { analytics, browser, events } = fixture();
  browser.location.href = "https://codefend.github.io/docs/?token=private#start";
  analytics.choose(true);
  analytics.pageView();
  browser.location.hash = "#another-heading";
  analytics.pageView();
  browser.location.href = "https://codefend.github.io/docs/examples/vite?token=private#setup";
  browser.document.title = "Vite | Codefend";
  analytics.pageView();
  analytics.pageView();
  const views = events().filter(([command, name]) => command === "event" && name === "page_view");
  assert.equal(views.length, 2);
  assert.deepEqual(views[1][2], {
    page_location: "https://codefend.github.io/docs/examples/vite",
    page_title: "Vite | Codefend",
    page_referrer: "https://codefend.github.io/docs/",
  });
  assert.equal(views[0][2].page_referrer, "https://example.com/search");
  assert.ok(!JSON.stringify(events()).includes("private"));
});

test("outbound clicks exclude internal links, non-web links, and URL parameters", () => {
  const { analytics, listeners, events } = fixture();
  analytics.choose(true);
  const click = (href) => listeners.get("click")({ target: { closest: () => ({ href }) } });
  click("https://codefend.github.io/docs/examples/vite");
  click("mailto:someone@example.com");
  click("https://github.com/Codefend/core?token=private#readme");
  click("https://www.npmjs.com/package/codefend");
  const clicks = events().filter(([, name]) => name === "click");
  assert.equal(clicks.length, 2);
  assert.deepEqual(clicks[0][2], { link_url: "https://github.com/Codefend/core", link_domain: "github.com", outbound: true });
  assert.ok(!JSON.stringify(clicks).includes("private"));
});

test("withdrawal stops events, clears this site's cookies, persists rejection, and reloads", () => {
  const { analytics, browser, events, storage, listeners, deletedCookies, reloads } = fixture();
  analytics.choose(true);
  const before = events().length;
  analytics.choose(false);
  browser.location.href = "https://codefend.github.io/docs/examples/vite";
  analytics.pageView();
  assert.equal(events().length, before);
  assert.equal(browser[`ga-disable-${id}`], true);
  assert.equal(JSON.parse(storage.get(key)).accepted, false);
  assert.equal(listeners.has("click"), false);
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
