/**
 * Central checkout and offer settings.
 * Checkout activates only when both destination URLs are configured.
 */
const runtime = import.meta.env as unknown as Record<string, string | undefined>;

const startCheckout = "https://www.cashenginepro.com.br/checkout/6ad8bae4-7a8f-403e-a779-e029f0a10236";
const proCheckout = "https://www.cashenginepro.com.br/checkout/bfbdf4ff-f212-48c2-93c2-f69e188c9199";
const supportEmail = runtime.VITE_CARDIO_SUPPORT_EMAIL?.trim() ?? "";
const termsUrl = runtime.VITE_CARDIO_TERMS_URL?.trim() ?? "";
const privacyUrl = runtime.VITE_CARDIO_PRIVACY_URL?.trim() ?? "";
const refundUrl = runtime.VITE_CARDIO_REFUND_URL?.trim() ?? "";

export type OfferPlanId = "start" | "pro";

export const offerConfig = Object.freeze({
  mode: startCheckout && proCheckout ? "live" : "prelaunch",
  prices: { start: 9.9, pro: 29.9 },
  checkoutUrls: { start: startCheckout, pro: proCheckout },
  waitlistEndpoint: runtime.VITE_CARDIO_WAITLIST_ENDPOINT?.trim() ?? "",
  supportEmail,
  legalUrls: { terms: termsUrl, privacy: privacyUrl, refund: refundUrl },
  metaPixelId: "2059482651425114",
  // Enabled by default; sales-analytics.ts still restricts it to production origin/path and top-level pages.
  metaPixelEnabled: true,
});
