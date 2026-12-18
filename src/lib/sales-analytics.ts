import { offerConfig } from "./offer-config";

type PixelFunction = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  loaded?: boolean;
  version?: string;
};

type PixelEvent = "PageView" | "ViewContent" | "InitiateCheckout";
type PixelPayload = Record<string, string | number | string[]>;

type PixelWindow = Window & {
  fbq?: PixelFunction;
  _fbq?: PixelFunction;
  __pedi360InitializedPixels?: Set<string>;
};

const PIXEL_PRODUCTION_ORIGIN = "https://pedi-360.lovable.app";
const PIXEL_LANDING_PATHS = new Set(["/anuncio", "/anuncios"]);

/**
 * Only the top-level published advertising routes may accept checkout actions.
 * Lovable previews and editor frames always fail this origin/path check.
 */
export function isProductionAdContextAllowed(): boolean {
  if (typeof window === "undefined") return false;
  if (window.location.origin !== PIXEL_PRODUCTION_ORIGIN) return false;
  if (!PIXEL_LANDING_PATHS.has(window.location.pathname)) return false;
  if (window.self !== window.top) return false;
  return true;
}

/** Pixel delivery requires explicit config and the exact top-level production ad route. */
export function isMetaPixelContextAllowed(): boolean {
  if (!offerConfig.metaPixelEnabled || !offerConfig.metaPixelId) return false;
  return isProductionAdContextAllowed();
}

export function initializeMetaPixel(pixelId: string) {
  if (!pixelId || !isMetaPixelContextAllowed()) return;
  const host = window as PixelWindow;
  if (!host.fbq) {
    const fbq = ((...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue?.push(args);
    }) as PixelFunction;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    host.fbq = fbq;
    host._fbq = fbq;

    if (!document.querySelector('script[data-pedi360-meta-pixel="true"]')) {
      const loadMetaPixelScript = () => {
        window.removeEventListener("pointerdown", loadMetaPixelScript);
        window.removeEventListener("keydown", loadMetaPixelScript);
        if (!isMetaPixelContextAllowed() || document.querySelector('script[data-pedi360-meta-pixel="true"]')) return;

        const script = document.createElement("script");
        script.async = true;
        script.src = "https://connect.facebook.net/en_US/fbevents.js";
        script.dataset["pedi360MetaPixel"] = "true";
        document.head.appendChild(script);
      };
      const idleWindow = window as Window & {
        requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      };

      window.addEventListener("pointerdown", loadMetaPixelScript, { once: true, passive: true });
      window.addEventListener("keydown", loadMetaPixelScript, { once: true });
      if (typeof idleWindow.requestIdleCallback === "function") {
        idleWindow.requestIdleCallback(loadMetaPixelScript, { timeout: 2500 });
      } else {
        window.setTimeout(loadMetaPixelScript, 1000);
      }
    }
  }

  const fbq = host.fbq;
  if (!fbq) return;
  const initializedPixels = host.__pedi360InitializedPixels ??= new Set<string>();
  if (!initializedPixels.has(pixelId)) {
    fbq("init", pixelId);
    initializedPixels.add(pixelId);
  }
}

export function trackMetaEvent(event: PixelEvent, payload?: PixelPayload) {
  if (!isMetaPixelContextAllowed()) return;
  const pixel = (window as PixelWindow).fbq;
  if (!pixel) return;
  if (payload) pixel("track", event, payload);
  else pixel("track", event);
}

// Purchase is intentionally excluded here. The checkout provider or a server
// webhook must confirm and deduplicate a paid transaction before emitting it.

/** Carry only common attribution parameters through a configured checkout or waitlist endpoint. */
export function readAttribution(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const allowedParams = new Set([
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "fbclid",
    "gclid",
    "xcod",
    "sck",
  ]);
  const attribution: Record<string, string> = {};
  params.forEach((value, key) => {
    const normalizedKey = key.toLowerCase();
    const normalizedValue = value.trim();
    if (allowedParams.has(normalizedKey) && normalizedValue) {
      attribution[normalizedKey] = normalizedValue;
    }
  });
  return attribution;
}
