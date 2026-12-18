/**
 * Central checkout and offer settings.
 * Checkout activates only when both destination URLs are configured.
 */
const runtime = import.meta.env as unknown as Record<string, string | undefined>;

const startCheckout = "https://www.cashenginepro.com.br/checkout/48f451b9-f4d4-4241-af8a-5f7510a8f088";
const proCheckout = "https://www.cashenginepro.com.br/checkout/341e0680-4d78-4be6-97e0-fad217d9bb62";
const supportEmail = runtime["VITE_CARDIO_SUPPORT_EMAIL"]?.trim() ?? "";
const termsUrl = runtime["VITE_CARDIO_TERMS_URL"]?.trim() ?? "";
const privacyUrl = runtime["VITE_CARDIO_PRIVACY_URL"]?.trim() ?? "";
const refundUrl = runtime["VITE_CARDIO_REFUND_URL"]?.trim() ?? "";

export type OfferPlanId = "start" | "pro";

export const offerConfig = Object.freeze({
  mode: startCheckout && proCheckout ? "live" : "prelaunch",
  prices: { start: 9.9, pro: 29.9 },
  checkoutUrls: { start: startCheckout, pro: proCheckout },
  waitlistEndpoint: runtime["VITE_CARDIO_WAITLIST_ENDPOINT"]?.trim() ?? "",
  supportEmail,
  legalUrls: { terms: termsUrl, privacy: privacyUrl, refund: refundUrl },
  metaPixelId: "2241339006816605",
  // The pixel runs only on the published /anuncio route, guarded by sales-analytics.ts.
  metaPixelEnabled: true,
});
