import { createFileRoute } from "@tanstack/react-router";
import { PedilabUpsellPage } from "../../components/pedilab-upsell-page";
import pageCss from "../../pedilab-upsell.css?url";

export const Route = createFileRoute("/upsell/pedilab")({
  component: PedilabUpsellPage,
  head: () => ({
    links: [
      { rel: "canonical", href: "https://pedi-360.lovable.app/upsell/pedilab" },
      { rel: "stylesheet", href: pageCss },
    ],
    meta: [
      { title: "PEDI LAB | Oferta complementar ao PEDI360" },
      { name: "description", content: "Conheça o PEDI LAB, uma biblioteca visual complementar de interpretação educacional de exames laboratoriais pediátricos." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});
