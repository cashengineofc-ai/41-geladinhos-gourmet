import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GelFeedbackRail } from "./gel-feedback-rail";
import { GelRecipeGallery } from "./gel-recipe-gallery";

let frame: FrameRequestCallback;
const step = (ms: number) => act(() => frame(ms));

beforeEach(() => {
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
    frame = callback;
    return 1;
  });
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

describe("esteiras dos geladinhos", () => {
  it("mantém as 11 conversas selecionadas identificadas como exemplos simulados", () => {
    render(<GelFeedbackRail />);
    const rail = screen.getByRole("region", { name: /esteira/i });
    expect(within(rail).getAllByRole("img")).toHaveLength(11);
    expect(screen.getByText("Conversas ilustrativas, não avaliações verificadas.")).toBeVisible();
    expect(rail.querySelectorAll("figcaption")).toHaveLength(0);
    expect(screen.queryByRole("button", { name: "Pausar" })).not.toBeInTheDocument();
  });

  for (const variant of ["feedback", "receitas"] as const) {
    it(`${variant}: passa o mouse sem pausar, segura para pausar, solta para retomar`, () => {
      render(variant === "feedback" ? <GelFeedbackRail /> : <GelRecipeGallery />);
      const rail = screen.getByRole("region", { name: variant === "feedback" ? /esteira/i : /amostras de receitas/i });
      step(100); step(150); step(200);
      expect(rail.scrollLeft).toBeGreaterThan(0);
      let position = rail.scrollLeft;
      fireEvent.pointerEnter(rail, { pointerType: "mouse" });
      step(250); step(300);
      expect(rail.scrollLeft).toBeGreaterThan(position);
      position = rail.scrollLeft;
      fireEvent.pointerDown(rail, { pointerType: "mouse", pointerId: 1, button: 0 });
      step(350); step(400);
      expect(rail.scrollLeft).toBe(position);
      fireEvent.pointerUp(window, { pointerType: "mouse", pointerId: 1, button: 0 });
      step(450); step(500);
      expect(rail.scrollLeft).toBeGreaterThan(position);
      position = rail.scrollLeft;
      fireEvent.touchStart(rail);
      step(550); step(600);
      expect(rail.scrollLeft).toBe(position);
      fireEvent.touchEnd(window);
      step(650); step(700);
      expect(rail.scrollLeft).toBeGreaterThan(position);
      position = rail.scrollLeft;
      fireEvent.keyDown(rail, { key: " " });
      step(750); step(800);
      expect(rail.scrollLeft).toBe(position);
      fireEvent.keyDown(rail, { key: " " });
      step(850); step(900);
      expect(rail.scrollLeft).toBeGreaterThan(position);
    });
  }

  it("não inicia a animação para quem prefere movimento reduzido", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true, addEventListener: () => {}, removeEventListener: () => {},
    } as unknown as MediaQueryList);
    render(<GelFeedbackRail />);
    expect(window.requestAnimationFrame).not.toHaveBeenCalled();
  });
});
