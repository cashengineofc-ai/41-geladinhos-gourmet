import { useEffect, useRef, useState } from "react";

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

function file(index: number, kind: "mini" | "ingredientes" | "preparo") {
  return "/fichas-geladinhos/" + String(index + 1).padStart(2, "0") + "-" + kind + ".webp";
}

export function GelRecipeGallery() {
  const rail = useRef<HTMLOListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  function checkEdges() {
    const el = rail.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft < 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  }

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const observer = new ResizeObserver(checkEdges);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function move(direction: number) {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild;
    if (!card) return;
    const width = card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap);
    el.scrollBy({
      left: width * direction,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <div className="recipe-gallery">
      <div className="recipe-gallery-head">
        <p id="gel-gallery-help">
          Arraste para ver os 9 sabores. Toque em uma ficha para ampliar a receita e o preparo.
        </p>
        <div className="recipe-gallery-controls">
          <button type="button" aria-label="Sabores anteriores" aria-controls="gel-recipe-rail" disabled={edges.start} onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Próximos sabores" aria-controls="gel-recipe-rail" disabled={edges.end} onClick={() => move(1)}>→</button>
        </div>
      </div>
      <ol ref={rail} className="recipe-gallery-rail" id="gel-recipe-rail" aria-label="Fichas de receitas 1 a 9" aria-describedby="gel-gallery-help" onScroll={checkEdges}>
        {recipes.map((name, index) => (
          <li key={name}>
            <button className="recipe-gallery-card" type="button" aria-haspopup="dialog" aria-label={"Abrir ficha " + (index + 1) + ": " + name} onClick={() => {
              setSelected(index);
              dialog.current?.showModal();
            }}>
              <img src={file(index, "mini")} alt="" width={450} height={600} loading="lazy" decoding="async" />
              <span className="recipe-card-caption">
                <span className="recipe-card-num">{String(index + 1).padStart(2, "0")}</span>
                <span>{name}</span>
                <svg aria-hidden="true" width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 15 15 5H8m7 0v7" /></svg>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <dialog ref={dialog} className="recipe-gallery-dialog" aria-labelledby="gel-recipe-title" onClose={() => setSelected(null)} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <div className="recipe-dialog-inner">
          <div className="recipe-dialog-head">
            <h3 id="gel-recipe-title">{selected === null ? "Ficha de receita" : recipes[selected]}</h3>
            <button autoFocus type="button" aria-label="Fechar ficha" onClick={() => dialog.current?.close()}>×</button>
          </div>
          {selected !== null && (
            <div className="recipe-dialog-pages">
              {(["ingredientes", "preparo"] as const).map((kind) => (
                <figure key={kind}>
                  <figcaption>{kind === "ingredientes" ? "01 · Ingredientes e medidas" : "02 · Passo a passo ilustrado"}</figcaption>
                  <a href={file(selected, kind)} target="_blank" rel="noopener" aria-label={"Abrir em tamanho maior: " + kind}>
                    <img src={file(selected, kind)} alt={(kind === "ingredientes" ? "Ingredientes, medidas e rendimento de " : "Seis etapas do preparo de ") + recipes[selected]} width={1080} height={1440} decoding="async" />
                  </a>
                </figure>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}
