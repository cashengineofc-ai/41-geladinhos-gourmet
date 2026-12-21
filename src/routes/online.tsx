import { createFileRoute } from "@tanstack/react-router";
import { GeladinhosPage, geladinhosHead } from "../components/geladinhos-page";
import { createPageViewConsent } from "../lib/geladinhos-page-view";

const onCookieChoice = createPageViewConsent(import.meta.env["VITE_GELADINHOS_META_PIXEL_ID"]);

export const Route = createFileRoute("/online")({
  head: geladinhosHead,
  component: () => <GeladinhosPage onCookieChoice={onCookieChoice} />,
});
