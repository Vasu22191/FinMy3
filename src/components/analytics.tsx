import { useEffect, useSyncExternalStore } from "react";
import { useLocation } from "@tanstack/react-router";

import { pages, siteOrigin } from "@/lib/seo";
import { isServiceSlug } from "@/lib/service-content";

const configuredId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() ?? "";
const measurementId = /^G-[A-Z0-9]+$/.test(configuredId) ? configuredId : "";
const storageKey = "finmy3-analytics-consent";
const consentEvent = "finmy3-analytics-change";
const disableKey = `ga-disable-${measurementId}`;

type TagWindow = Window & {
  dataLayer?: unknown[];
};

let loaded = false;
let lastPage: string | undefined;
let inMemoryConsent: boolean | undefined;

function readConsent() {
  if (inMemoryConsent !== undefined) return inMemoryConsent;
  try {
    return window.localStorage.getItem(storageKey) === "granted";
  } catch {
    return false;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(consentEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(consentEvent, callback);
    window.removeEventListener("storage", callback);
  };
}

function useAnalyticsConsent() {
  return useSyncExternalStore(subscribe, readConsent, () => false);
}

function setConsent(granted: boolean) {
  if (!granted && measurementId) {
    Object.assign(window, { [disableKey]: true });
  }

  try {
    window.localStorage.setItem(storageKey, granted ? "granted" : "denied");
    inMemoryConsent = undefined;
  } catch {
    inMemoryConsent = granted;
  }
  window.dispatchEvent(new Event(consentEvent));
}

function isPublicPage(path: string) {
  return (
    Object.hasOwn(pages, path) ||
    (path.startsWith("/services/") && isServiceSlug(path.slice("/services/".length)))
  );
}

export function SiteAnalytics() {
  const granted = useAnalyticsConsent();
  const pathname = useLocation({ select: (location) => location.pathname });

  useEffect(() => {
    if (!measurementId || window.location.origin !== siteOrigin) return;

    const tagWindow = Object.assign(window as TagWindow, { [disableKey]: !granted });
    if (!granted) {
      lastPage = undefined;
      return;
    }
    if (!isPublicPage(pathname) || pathname === lastPage) return;

    const pageLocation = siteOrigin + pathname;
    const queue = (tagWindow.dataLayer ??= []);
    function gtag(...args: unknown[]) {
      queue.push(args);
    }

    if (!loaded) {
      const script = document.createElement("script");
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
      script.async = true;
      script.referrerPolicy = "no-referrer";
      document.head.append(script);

      gtag("js", new Date());
      gtag("config", measurementId, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: pageLocation,
        page_referrer: "",
      });
      loaded = true;
    }

    gtag("event", "page_view", { page_location: pageLocation, page_referrer: "" });
    lastPage = pathname;
  }, [granted, pathname]);

  return null;
}

export function AnalyticsPreference() {
  const granted = useAnalyticsConsent();
  if (!measurementId) return null;

  return (
    <section>
      <h2 className="text-lg font-extrabold text-foreground">Optional website analytics</h2>
      <p className="mt-2 leading-7 text-muted-foreground">
        If you allow analytics, FinMy3 uses Google Analytics to measure visits to public pages. Your
        choice is stored in this browser and can be changed here.
      </p>
      <button
        type="button"
        className="mt-3 rounded-md border border-border px-3 py-2 text-sm font-semibold"
        onClick={() => setConsent(!granted)}
      >
        {granted ? "Disable website analytics" : "Allow website analytics"}
      </button>
    </section>
  );
}
