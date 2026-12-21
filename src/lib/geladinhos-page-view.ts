type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push?: Pixel;
  loaded: boolean;
  version: string;
};

export function createPageViewConsent(pixelId: unknown) {
  let ownedPixel: Pixel | undefined;
  let sent = false;

  return (choice: "accepted" | "rejected") => {
    if (typeof window === "undefined") return;
    const { origin, pathname } = window.location;
    if (
      origin !== "https://geladinhos-gourmet-facil.lovable.app" ||
      !/^\/online\/?$/.test(pathname) ||
      window.top !== window
    ) return;
    const pixelWindow = window as Window & { fbq?: Pixel; _fbq?: Pixel };
    if (choice !== "accepted" ||
        (window.navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) {
      ownedPixel?.("consent", "revoke");
      return;
    }
    if (typeof pixelId !== "string" || !/^\d{10,20}$/.test(pixelId) ||
        pixelId === "3746856945488945" || (pixelWindow.fbq && !ownedPixel)) return;

    if (!ownedPixel) {
      const pixel = ((...args: unknown[]) => {
        if (pixel.callMethod) pixel.callMethod(...args);
        else pixel.queue.push(args);
      }) as Pixel;
      pixel.queue = [];
      pixel.push = pixel;
      pixel.loaded = true;
      pixel.version = "2.0";
      pixelWindow.fbq = pixelWindow._fbq = ownedPixel = pixel;
      pixel("consent", "grant");
      pixel("init", pixelId);
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(script);
    } else {
      ownedPixel("consent", "grant");
    }
    if (!sent) {
      sent = true;
      ownedPixel("trackSingle", pixelId, "PageView");
    }
  };
}
