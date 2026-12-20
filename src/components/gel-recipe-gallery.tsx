import { useEffect, useRef } from "react";

const recipes = [
  "Morango cremoso",
  "Maracujá cremoso",
  "Chocolate intenso",
  "Coco cremoso",
  "Cheesecake de frutas vermelhas",
  "Pistache com chocolate branco",
  "Banoffee",
  "Limão com merengue",
  "Doce de leite com flor de sal",
] as const;

const alcoholicRecipes = [
  "Caipirinha de Limão",
  "Piña Colada Cremosa",
  "Maracujá com Vodka",
  "Morango com Rum",
] as const;

export function GelRecipeGallery({ collection = "principal" }: { collection?: "principal" | "alcoolicos" } = {}) {
  const optional = collection === "alcoolicos";
  const items = optional ? alcoholicRecipes : recipes;
  const folder = optional ? "/fichas-geladinhos-alcoolicos/" : "/fichas-geladinhos/";
  const helpId = optional ? "gel-alcohol-gallery-help" : "gel-gallery-help";
  const rail = useRef<HTMLDivElement>(null);
  const duplicate = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = rail.current;
    const copy = duplicate.current;
    if (!el || !copy) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let active = false;
    let hover = false;
    let hold = false;
    let resume = 0;
    let last = 0;
    let position = el.scrollLeft;
    let rendered = el.scrollLeft;
    let loopWidth = copy.offsetLeft;

    function layout() {
      if (copy) loopWidth = copy.offsetLeft;
    }
    const size = new ResizeObserver(layout);
    size.observe(el);

    function onScrollFrame(now: number) {
      if (!el) return;
      const dt = last ? Math.min(now - last, 40) : 0;
      last = now;
      const at = el.scrollLeft;
      const paused = reduced.matches || hover || hold || document.activeElement === el || now < resume;
      if (paused || Math.abs(at - rendered) > 1) position = at;
      if (!paused && loopWidth > 0) {
        position += dt * 0.032;
        if (position >= loopWidth) position %= loopWidth;
        el.scrollLeft = position;
      }
      rendered = el.scrollLeft;
      frame = requestAnimationFrame(onScrollFrame);
    }

    function enable() {
      if (!active || reduced.matches || document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      } else if (!frame) {
        frame = requestAnimationFrame(onScrollFrame);
      }
    }
    const view = new IntersectionObserver(([entry]) => {
      active = Boolean(entry?.isIntersecting);
      enable();
    });
    view.observe(el);

    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") hover = true; };
    const leave = () => { hover = false; };
    const pointerDown = () => { hold = true; };
    const delay = () => { resume = performance.now() + 4000; };
    const pointerUp = () => { if (hold) { hold = false; delay(); } };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", pointerDown, { passive: true });
    el.addEventListener("wheel", delay, { passive: true });
    window.addEventListener("pointerup", pointerUp, { passive: true });
    window.addEventListener("pointercancel", pointerUp, { passive: true });
    reduced.addEventListener("change", enable);
    document.addEventListener("visibilitychange", enable);

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", pointerDown);
      el.removeEventListener("wheel", delay);
      window.removeEventListener("pointerup", pointerUp);
      window.removeEventListener("pointercancel", pointerUp);
      reduced.removeEventListener("change", enable);
      document.removeEventListener("visibilitychange", enable);
    };
  }, []);

  const cards = items.map((name, index) => {
    const number = String(index + 1).padStart(2, "0");
    return (
      <li className="recipe-gallery-card" key={name}>
        <div className="recipe-card-caption"><span className="recipe-card-num">{number}</span><span>{name}</span></div>
        <div className="recipe-card-pages">
          <figure>
            <img src={folder + number + "-mini.webp"} alt={"Ingredientes e medidas: " + name} width={450} height={600} decoding="async" loading="lazy" draggable={false} />
            <figcaption>Ingredientes</figcaption>
          </figure>
          <figure>
            <img src={folder + number + "-preparo-mini.webp"} alt={"Passo a passo ilustrado: " + name} width={450} height={600} decoding="async" loading="lazy" draggable={false} />
            <figcaption>Modo de preparo</figcaption>
          </figure>
        </div>
      </li>
    );
  });

  return (
    <div className="recipe-gallery">
      <p className="recipe-gallery-intro" id={helpId}>
        {optional ? "Confira quatro amostras do adicional: ingredientes e preparo lado a lado." : "Veja os 9 sabores e o preparo de cada um, lado a lado."}
      </p>
      <div className="recipe-gallery-rail" ref={rail} tabIndex={0} role="region" aria-label={optional ? "Amostras de Geladinhos Alcoólicos" : "Amostras de receitas 1 a 9"} aria-describedby={helpId}>
        <ol className="recipe-gallery-sequence">{cards}</ol>
        <ol className="recipe-gallery-sequence recipe-gallery-repeat" aria-hidden="true" ref={duplicate}>{cards}</ol>
      </div>
    </div>
  );
}
