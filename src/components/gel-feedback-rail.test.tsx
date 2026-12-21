import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GelFeedbackRail } from "./gel-feedback-rail";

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

describe("esteira de conversas simuladas", () => {
  it("mostra as 41 conversas e identifica cada imagem como simulação", () => {
    render(<GelFeedbackRail />);
    const rail = screen.getByRole("region", { name: /esteira/i });
    expect(within(rail).getAllByRole("img")).toHaveLength(41);
    for (const card of within(rail).getAllByRole("listitem")) {
      expect(within(card).getByText(/Não é um depoimento real/)).toBeVisible();
    }
  });

  it("avança automaticamente e pausa durante toque ou pausa manual", () => {
    render(<GelFeedbackRail />);
    const rail = screen.getByRole("region", { name: /esteira/i });
    step(100); step(150); step(200);
    expect(rail.scrollLeft).toBeGreaterThan(0);
    const position = rail.scrollLeft;
    fireEvent.touchStart(rail);
    step(250); step(300);
    expect(rail.scrollLeft).toBe(position);
    fireEvent.touchEnd(rail);
    step(350); step(400);
    expect(rail.scrollLeft).toBeGreaterThan(position);
    fireEvent.click(screen.getByRole("button", { name: "Pausar" }));
    expect(screen.getByRole("button", { name: "Retomar" })).toBeVisible();
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
  });

  it("não anima se o usuário prefere movimento reduzido", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true,
      addEventListener: () => {},
      removeEventListener: () => {},
    } as unknown as MediaQueryList);
    render(<GelFeedbackRail />);
    expect(screen.queryByRole("button", { name: "Pausar" })).not.toBeInTheDocument();
  });
});
