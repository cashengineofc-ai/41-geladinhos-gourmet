import { useRef } from "react";
import { useAutoScrollRail } from "../lib/auto-scroll-rail";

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

  useAutoScrollRail(rail, duplicate, 32);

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
      <span id={helpId + "-motion"} className="gel-rail-sr-only">Segure para pausar e solte para continuar. Pelo teclado, Espaço ou Enter pausa e retoma.</span>
      <div className="recipe-gallery-rail" ref={rail} tabIndex={0} role="region" aria-label={optional ? "Amostras de Geladinhos Alcoólicos" : "Amostras de receitas 1 a 9"} aria-describedby={helpId + " " + helpId + "-motion"}>
        <ol className="recipe-gallery-sequence">{cards}</ol>
        <ol className="recipe-gallery-sequence recipe-gallery-repeat" aria-hidden="true" ref={duplicate}>{cards}</ol>
      </div>
    </div>
  );
}
