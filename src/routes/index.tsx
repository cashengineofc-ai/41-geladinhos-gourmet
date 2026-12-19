import { createFileRoute } from "@tanstack/react-router";
import { type ReactNode } from "react";
import styles from "../geladinhos.css?url";

const title =
  "41 Geladinhos Gourmet | Para fazer em casa ou vender no Carnaval";
const description =
  "41 receitas de geladinho gourmet para fazer em casa ou preparar para vender. Conheça também os Geladinhos Alcoólicos, uma coleção opcional para adultos.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    links: [{ rel: "stylesheet", href: styles }],
  }),
  component: Index,
});

const contents = [
  [
    "01",
    "Cremosos e clássicos",
    "Do chocolate ao creme, sabores para servir geladinhos fora da rotina.",
  ],
  [
    "02",
    "Frutas e combinações",
    "Escolha entre sabores como morango, manga e maracujá e experimente novas combinações.",
  ],
  [
    "03",
    "Receitas com passo a passo",
    "Consulte ingredientes, medidas, rendimento e modo de preparo em cada ficha.",
  ],
  [
    "04",
    "Para fazer em casa ou vender",
    "Prepare os favoritos da família ou comece a oferecer os sabores que você mais gostou de fazer.",
  ],
];
const flavorExamples = [
  ["chocolate", "Chocolate"],
  ["strawberry", "Morango"],
  ["mango", "Manga"],
  ["passion", "Maracujá"],
  ["cream", "Creme"],
  ["pistachio", "Pistache"],
  ["blueberry", "Mirtilo"],
  ["raspberry", "Framboesa"],
  ["cookies", "Cookies & creme"],
] as const;

const faq = [
  [
    "O que vem no guia principal?",
    "São 41 receitas digitais de geladinhos gourmet, com ingredientes, medidas, rendimento e modo de preparo.",
  ],
  [
    "Serve para quem quer fazer só para a família?",
    "Sim. Escolha o sabor e siga a ficha. Você pode fazer para servir em casa, dividir com a família ou levar para um encontro.",
  ],
  [
    "Posso preparar as receitas para vender?",
    "Sim. O mesmo guia serve para quem quer preparar sabores para oferecer por encomenda ou em eventos. O conteúdo é de receitas, não uma consultoria de vendas.",
  ],
  [
    "Os Geladinhos Alcoólicos estão incluídos?",
    "Não. Geladinhos Alcoólicos é um adicional opcional para adultos, separado das 41 receitas do guia principal.",
  ],
  [
    "O material é físico ou digital?",
    "O guia é digital. O livro e os geladinhos mostrados nas imagens ilustram as receitas.",
  ],
  [
    "Já posso comprar?",
    "Ainda não. Esta é uma prévia para revisão e não recebe pagamentos.",
  ],
];

function Section({
  id,
  label,
  heading,
  children,
  tone = "",
}: {
  id: string;
  label: string;
  heading: string;
  children: ReactNode;
  tone?: string;
}) {
  return (
    <section
      className={`block ${tone}`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="wrap">
        <div className="section-head">
          <p className="tag">{label}</p>
          <h2 id={`${id}-title`}>{heading}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="g-page" id="topo">
      <header className="hero">
        <div className="wrap">
          <a href="#topo" className="wordmark">
            <span aria-hidden="true">✦</span> 41 GELADINHOS{" "}
            <strong>GOURMET</strong>
          </a>
          <div className="hero-inner">
            <p className="tag hero-tag">GUIA DIGITAL · 41 RECEITAS</p>
            <h1>
              41 Geladinhos Gourmet <em>para fazer em casa ou vender.</em>
            </h1>
            <p className="lead">
              Chocolate cremoso, morango com creme, maracujá e muito mais.
              Escolha o sabor e siga a receita, seja pra dividir em casa ou
              preparar pra vender no Carnaval.
            </p>
            <picture>
              <source
                type="image/avif"
                srcSet="/geladinhos-hero-520.avif 520w, /geladinhos-hero-1000.avif 1000w"
                sizes="(max-width: 700px) calc(100vw - 32px), 780px"
              />
              <img
                className="hero-art"
                src="/geladinhos-hero.webp"
                alt="Mockup do livro 41 Geladinhos Gourmet com nove sabores e frutas. Ao lado, Geladinhos Alcoólicos como adicional opcional."
                width={1000}
                height={667}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            <div className="actions">
              <a className="btn primary" href="#plano-completo">
                Ver Plano Completo <span aria-hidden="true">↓</span>
              </a>
              <a className="btn secondary" href="#amostras">
                Conhecer os sabores
              </a>
            </div>
          </div>
        </div>
      </header>
      <main>
        <section className="benefits" aria-label="Benefícios">
          <div className="wrap benefits-inner">
            <span>✓ 41 receitas</span>
            <span>✓ Ingredientes e modo de preparo</span>
            <span>✓ Para fazer em casa ou vender</span>
          </div>
        </section>
        <Section
          id="amostras"
          label="PROVE A IDEIA"
          heading="Qual sabor você vai fazer primeiro?"
        >
          <figure className="flavor-visual">
            <picture>
              <source
                type="image/avif"
                srcSet="/geladinhos-nove-sabores-520.avif 520w, /geladinhos-nove-sabores-960.avif 960w"
                sizes="(max-width: 700px) calc(100vw - 32px), 780px"
              />
              <img
                src="/geladinhos-nove-sabores.webp"
                width={960}
                height={640}
                loading="lazy"
                decoding="async"
                alt="Nove geladinhos gourmet lado a lado em leque, com cores e sabores diferentes"
              />
            </picture>
            <figcaption>
              Imagem ilustrativa de nove ideias de sabores.
            </figcaption>
          </figure>
          <ul
            className="flavor-strip"
            aria-label="Nove ideias de sabores para o cardápio"
          >
            {flavorExamples.map(([flavor, name]) => (
              <li key={flavor} data-flavor={flavor}>
                <span className="flavor-swatch" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
          <p className="section-text flavor-note">
            Comece pelos seus favoritos: chocolate pra quem gosta de um sabor
            intenso, morango com creme pra servir em casa e maracujá pra quem
            prefere uma fruta mais azedinha.
          </p>
        </Section>
        <Section
          id="metodo"
          label="MÉTODO"
          heading="Um guia, dois jeitos de usar."
          tone="teal"
        >
          <div className="compare">
            <article className="card">
              <h3>Pra fazer em casa</h3>
              <p>
                Escolha um sabor, veja quanto a receita rende e prepare pra
                servir depois do almoço, dividir com a família ou levar pra um
                encontro.
              </p>
            </article>
            <article className="card">
              <h3>Pra preparar e vender</h3>
              <p>
                Use as fichas pra repetir os sabores que deram certo pra você e
                oferecer opções diferentes por encomenda, em festas ou no
                Carnaval.
              </p>
            </article>
          </div>
        </Section>
        <Section
          id="conteudo"
          label="POR DENTRO DO KIT"
          heading="41 receitas, do primeiro ingrediente ao freezer."
        >
          <div className="cards">
            {contents.map(([no, name, body]) => (
              <article className="card" key={no}>
                <p className="tag">{no}</p>
                <h3>{name}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </Section>
        <Section
          id="comparacao"
          label="FUNDAMENTOS DO GUIA"
          heading="Saiba o que separar antes de começar."
          tone="tint"
        >
          <div className="compare">
            <article className="card">
              <h3>O que vai na receita</h3>
              <ul>
                <li>Ingredientes listados por sabor.</li>
                <li>Medidas para seguir o preparo.</li>
                <li>Rendimento indicado na ficha.</li>
              </ul>
            </article>
            <article className="card highlight">
              <h3>O que fazer com cada ingrediente</h3>
              <ul>
                <li>Etapas do preparo na ordem.</li>
                <li>Como montar o geladinho no saquinho.</li>
                <li>Orientação de congelamento da receita.</li>
              </ul>
            </article>
          </div>
        </Section>
        <Section
          id="material"
          label="GUIA DIGITAL"
          heading="Receitas pra consultar na cozinha."
          tone="teal"
        >
          <div className="material">
            <div className="material-icon" aria-hidden="true">
              ▤
            </div>
            <p>
              Abra a ficha no celular, separe os ingredientes e siga o passo a
              passo sem precisar procurar a receita em vários lugares.
            </p>
          </div>
        </Section>
        {/* Bônus e depoimentos ficam ocultos até haver material aprovado; preservar estes pontos de inserção. */}
        <div id="bonus" hidden />
        <Section
          id="passo-a-passo"
          label="COMO USAR"
          heading="Do sabor que você escolheu ao geladinho pronto."
        >
          <ol className="cards steps">
            {[
              "Escolha o sabor",
              "Separe os ingredientes",
              "Siga o preparo da ficha",
              "Congele e sirva",
            ].map((step, i) => (
              <li className="card" key={step}>
                <span className="step-no">{i + 1}</span>
                <h3>{step}</h3>
              </li>
            ))}
          </ol>
        </Section>
        <div id="depoimentos" hidden />
        <Section
          id="planos"
          label="PLANO COMPLETO"
          heading="Leve as 41 receitas de Geladinhos Gourmet."
          tone="tint"
        >
          <article id="plano-completo" className="plan">
            <p className="tag">ACESSO DIGITAL</p>
            <h3>41 Geladinhos Gourmet</h3>
            <ul>
              <li>✓ 41 receitas de geladinhos gourmet</li>
              <li>✓ Ingredientes e medidas por receita</li>
              <li>✓ Modo de preparo e rendimento</li>
              <li>✓ Para fazer em casa ou preparar para vender</li>
            </ul>
            <button type="button" className="btn primary" disabled>
              Checkout indisponível na prévia
            </button>
          </article>
        </Section>
        <Section
          id="informacoes"
          label="ADICIONAL OPCIONAL · PARA ADULTOS"
          heading="Geladinhos Alcoólicos"
        >
          <p className="section-text">
            Sabores e drinques deliciosos com álcool, para adultos. A coleção é
            separada das 41 receitas principais, com ideias como caipirinha de
            limão, piña colada e maracujá com vodka.
          </p>
        </Section>
        <Section
          id="faq"
          label="PERGUNTAS FREQUENTES"
          heading="Tire suas dúvidas."
          tone="tint"
        >
          <div className="faq">
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </Section>
        <Section
          id="oferta-final"
          label="41 GELADINHOS GOURMET"
          heading="Escolha seu sabor. O passo a passo já está no guia."
          tone="teal"
        >
          <div className="actions">
            <a className="btn primary" href="#plano-completo">
              Ver Plano Completo <span aria-hidden="true">↓</span>
            </a>
          </div>
        </Section>
      </main>
      <footer className="g-footer">
        <div className="wrap">
          <strong>41 Geladinhos Gourmet</strong>
          <a href="#topo">Voltar ao topo ↑</a>
        </div>
      </footer>
      <a href="#plano-completo" className="g-fixed">
        Ver Plano Completo <span aria-hidden="true">↓</span>
      </a>
    </div>
  );
}
