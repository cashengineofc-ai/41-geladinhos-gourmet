import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { GeladinhosPage } from "./geladinhos-page";

vi.mock("./gel-feedback-rail", () => ({ GelFeedbackRail: () => null }));
vi.mock("./gel-recipe-gallery", () => ({ GelRecipeGallery: () => null }));

describe("oferta e garantia dos geladinhos", () => {
  it("especifica os seis bônus no plano completo sem mudar o básico", () => {
    render(<GeladinhosPage />);
    const list = screen.getByRole("list", { name: "Seis bônus na oferta do Plano Completo" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(6);
    expect(within(list).getByText("Cremosidade sem Mistério")).toBeVisible();
    expect(within(list).getByText("Monte sua Coleção de Sabores")).toBeVisible();
    expect(screen.getByText("R$ 19,90")).toBeVisible();
    expect(screen.getByText("R$ 9,90")).toBeVisible();
    expect(screen.getByRole("button", { name: "Comprar Plano Completo" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Comprar Básico" })).toBeDisabled();
    const complete = document.querySelector("#plano-completo")!;
    const basic = document.querySelector("#plano-basico")!;
    expect(within(complete as HTMLElement).getByRole("img", { name: /Guia 41 Geladinhos Gourmet/ })).toBeVisible();
    expect(within(complete as HTMLElement).getByText("Compra segura · Acesso imediato · Material digital")).toBeVisible();
    expect(within(basic as HTMLElement).getByText("Compra segura · Acesso digital · Pagamento único")).toBeVisible();
  });
  it("mostra garantia de sete dias e os quatro selos aprovados", () => {
    render(<GeladinhosPage />);
    const guarantee = screen.getByRole("region", { name: /Compre com segurança/ });
    expect(within(guarantee).getByText("7 dias de garantia.")).toBeVisible();
    expect(within(guarantee).getByText(/reembolso integral em até 7 dias/)).toBeVisible();
    const trust = within(guarantee).getByRole("list", { name: "Informações de segurança" });
    expect(within(trust).getAllByRole("listitem")).toHaveLength(4);
    for (const name of ["Compra segura", "Satisfação garantida", "Privacidade e proteção", "Pix com segurança"]) {
      expect(within(trust).getByText(name)).toBeVisible();
    }
  });
  it("mantém o CTA para baixo antes dos planos, oculta nos planos e aponta para cima depois", () => {
    let start = 1500;
    let end = 2300;
    const rect = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      if (this.classList.contains("section-head")) return { top: start } as DOMRect;
      if (this.classList.contains("plans-preview")) return { bottom: end } as DOMRect;
      return { top: 0, bottom: 0 } as DOMRect;
    });
    try {
      render(<GeladinhosPage />);
      expect(document.querySelector(".g-fixed")).toHaveAttribute("data-direction", "down");
      start = 100;
      end = 1200;
      fireEvent.scroll(window);
      expect(document.querySelector(".g-fixed")).not.toBeInTheDocument();
      start = -1500;
      end = -1;
      fireEvent.scroll(window);
      expect(document.querySelector(".g-fixed")).toHaveAttribute("data-direction", "up");
      expect(document.querySelector(".gel-hero-cta")).toHaveTextContent("Ver Plano Completo");
      expect(document.querySelector(".gel-hero-cta")).not.toHaveTextContent("↓");
      expect(document.querySelector(".gel-final-cta")).toHaveTextContent("↑");
      expect(document.querySelector(".gel-final-cta")).not.toHaveTextContent("↓");
    } finally { rect.mockRestore(); }
  });
});
