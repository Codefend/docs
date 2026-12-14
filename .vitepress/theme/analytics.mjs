const consentKey = "codefend-docs-analytics-consent";
const consentLifetime = 180 * 24 * 60 * 60 * 1000;
const cookiePrefix = "codefend_docs";

export function createAnalytics({ measurementId, production, browser }) {
  const enabled = Boolean(
    production &&
      /^G-[A-Z0-9]+$/.test(measurementId ?? "") &&
      browser?.location.origin === "https://codefend.github.io" &&
      browser.location.pathname.startsWith("/docs/"),
  );
  let consent = null;
  let loaded = false;
  const document = browser?.document;

  if (enabled) {
    try {
      const saved = JSON.parse(browser.localStorage.getItem(consentKey));
      if (
        typeof saved?.accepted === "boolean" &&
        saved.expires > Date.now()
      ) {
        consent = saved.accepted;
      }
    } catch {
      // A blocked or malformed preference leaves analytics off.
    }
  }

  function start() {
    if (!enabled || consent !== true || loaded) {
      return;
    }
    loaded = true;
    browser[`ga-disable-${measurementId}`] = false;
    browser.dataLayer = browser.dataLayer || [];
    browser.gtag = function () {
      browser.dataLayer.push(arguments);
    };
    browser.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    browser.gtag("js", new Date());
    browser.gtag("config", measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: "none",
      cookie_path: "/docs/",
      cookie_prefix: cookiePrefix,
      cookie_expires: consentLifetime / 1000,
      cookie_update: false,
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);
  }

  function removeCookies() {
    for (const entry of document.cookie.split(";")) {
      const name = entry.split("=")[0].trim();
      if (
        !name.includes(cookiePrefix) &&
        name !== `_ga_${measurementId.slice(2)}`
      ) {
        continue;
      }
      for (const path of ["/docs/", "/"]) {
        for (const domain of ["", `; domain=${browser.location.hostname}`]) {
          document.cookie = `${name}=; Max-Age=0; path=${path}${domain}`;
        }
      }
    }
  }

  function choose(accepted) {
    if (!enabled) {
      return;
    }
    consent = accepted;
    try {
      browser.localStorage.setItem(
        consentKey,
        JSON.stringify({ accepted, expires: Date.now() + consentLifetime }),
      );
    } catch {
      // The choice still applies to this visit when storage is unavailable.
    }
    if (accepted) {
      start();
    } else {
      browser[`ga-disable-${measurementId}`] = true;
      removeCookies();
      // Reload removes the already executed Google tag and its listeners.
      if (loaded) {
        browser.location.reload();
      }
    }
  }

  function synchronizeChoice(event) {
    if (event.key === consentKey || event.key === null) {
      browser[`ga-disable-${measurementId}`] = true;
      browser.location.reload();
    }
  }
  if (enabled) {
    browser.addEventListener("storage", synchronizeChoice);
  }

  return {
    enabled,
    choice: () => consent,
    choose,
    start,
    dispose() {
      if (enabled) {
        browser.removeEventListener("storage", synchronizeChoice);
      }
    },
  };
}
