import { useEffect, useState, type ReactNode } from "react";
import styles from "../geladinhos.css?url";
import feedbackStyles from "./gel-feedback-rail.css?url";
import { GelFeedbackRail } from "./gel-feedback-rail";
import { GelRecipeGallery } from "./gel-recipe-gallery";

const title =
  "41 Geladinhos Gourmet | Para fazer em casa ou vender no Carnaval";
const description =
  "41 receitas de geladinho gourmet para fazer em casa ou preparar para vender. Conheça também os Geladinhos Alcoólicos, uma coleção opcional para adultos.";
export const geladinhosHead = () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    links: [{ rel: "stylesheet", href: styles }, { rel: "stylesheet", href: feedbackStyles }],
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
const bonuses = [
  {
    "name": "Cremosidade sem Mistério",
    "image": "/geladinhos-bonus/01-geladinhos-cremosidade-sem-misterio.webp",
    "imageAlt": "Geladinhos cremosos de baunilha e morango com checklist impresso de textura.",
    "label": "Guia de textura",
    "examples": [
      "Cristais de gelo",
      "Mistura separada",
      "Textura dura"
    ],
    "items": [
      "Checklist da base e do congelamento.",
      "Tabela de problemas e possíveis causas.",
      "Ajustes para experimentar no próximo lote."
    ]
  },
  {
    "name": "Casquinhas, Caldas e Recheios",
    "image": "/geladinhos-bonus/02-geladinhos-casquinhas-caldas-e-recheios.webp",
    "imageAlt": "Geladinhos de chocolate com casquinha, recheio cremoso e fichas de técnicas.",
    "label": "Técnicas ilustradas",
    "examples": [
      "Casquinha fina",
      "Veios de calda",
      "Centro recheado"
    ],
    "items": [
      "Como forrar o saquinho com chocolate.",
      "Como aplicar calda sem perder o marmorizado.",
      "Como dosar o recheio e fechar o saquinho."
    ]
  },
  {
    "name": "Trocas que Funcionam",
    "image": "/geladinhos-bonus/03-geladinhos-trocas-que-funcionam.webp",
    "imageAlt": "Geladinhos de morango, maracujá e baunilha junto à tabela de substituições.",
    "label": "Guia de substituições",
    "examples": [
      "Ingrediente original",
      "Alternativa",
      "O que muda"
    ],
    "items": [
      "Quadro de alternativas para itens da base e do sabor.",
      "Indicação do que muda na textura e no sabor.",
      "Alertas para trocas que pedem teste em lote pequeno."
    ]
  },
  {
    "name": "Saquinho Bem Fechado",
    "image": "/geladinhos-bonus/04-geladinhos-saquinho-bem-fechado.webp",
    "imageAlt": "Geladinho de maracujá com nó visível, funil e guia de envase.",
    "label": "Guia de envase",
    "examples": [
      "Meça a porção",
      "Deixe espaço",
      "Faça o nó"
    ],
    "items": [
      "Como escolher o saquinho e o funil.",
      "Como medir a porção e deixar espaço para o nó.",
      "Como conferir a vedação antes de congelar."
    ]
  },
  {
    "name": "Do Freezer à Caixa Térmica",
    "image": "/geladinhos-bonus/05-geladinhos-do-freezer-a-caixa-termica.webp",
    "imageAlt": "Caixa térmica aberta com geladinhos e checklist de transporte.",
    "label": "Checklist de transporte",
    "examples": [
      "Identifique",
      "Organize",
      "Transporte"
    ],
    "items": [
      "Modelo para identificar lotes e sabores.",
      "Checklist para arrumar a caixa térmica.",
      "Como separar as porções para a saída ou entrega."
    ]
  },
  {
    "name": "Monte sua Coleção de Sabores",
    "image": "/geladinhos-bonus/06-geladinhos-monte-sua-colecao-de-sabores.webp",
    "imageAlt": "Coleção de geladinhos de chocolate, frutas e creme com fichas de combinações.",
    "label": "Combinações prontas",
    "examples": [
      "Trio clássico",
      "Trio frutado",
      "Trio de sobremesa"
    ],
    "items": [
      "Trios montados com as receitas do guia.",
      "Combinações de clássicos, frutados e chocolatudos.",
      "Sugestões para servir em casa ou montar um cardápio."
    ]
  }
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

type CookieChoice = "accepted" | "rejected";
const previewPrivacyKey = "geladinhos-preview-cookie-choice-v1";

function CookieNotice({ onChoice }: { onChoice: ((choice: CookieChoice) => void) | undefined }) {
  const storageKey = onChoice ? "geladinhos-online-cookie-choice-v1" : previewPrivacyKey;
  const [choice, setChoice] = useState<CookieChoice | null>(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(storageKey);
      if (saved === "accepted" || saved === "rejected") {
        setChoice(saved);
        onChoice?.(saved);
      }
    } catch {
      // The controls still work in memory when iframe storage is unavailable.
    }
  }, [onChoice, storageKey]);

  function choose(next: CookieChoice) {
    setChoice(next);
    setEditing(false);
    try {
      window.sessionStorage.setItem(storageKey, next);
    } catch {
      // Storage can be unavailable in embedded previews.
    }
    onChoice?.(next);
  }

  return (
    <section
      aria-label="Preferências de cookies"
      style={{
        padding: "12px clamp(16px, 4vw, 40px)",
        background: "#fff7ee",
        color: "#361d20",
        borderBottom: "1px solid #e8c4cb",
        fontSize: 14,
      }}
    >
      <div
        style={{
          maxWidth: 1040,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        {choice === null || editing ? (
          <>
            <div style={{ flex: "1 1 280px" }}>
              <strong>Preferências de cookies</strong>
              <p style={{ margin: "4px 0 0" }}>
                Você permite cookies opcionais para medir a eficácia dos anúncios? Sua escolha não afeta o acesso à página.
              </p>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => choose("rejected")}
                style={{
                  background: "#fff7ee",
                  color: "#59213a",
                  border: "1px solid #a65370",
                  borderRadius: 8,
                  minHeight: 44,
                  padding: "8px 14px",
                  cursor: "pointer",
                }}
              >
                Recusar opcionais
              </button>
              <button
                type="button"
                onClick={() => choose("accepted")}
                style={{
                  background: "#842b51",
                  color: "#fff",
                  border: "1px solid #842b51",
                  borderRadius: 8,
                  minHeight: 44,
                  padding: "8px 14px",
                  cursor: "pointer",
                }}
              >
                Aceitar opcionais
              </button>
            </div>
          </>
        ) : (
          <>
            <span role="status">
              Cookies opcionais {choice === "accepted" ? "aceitos" : "recusados"}.
            </span>
            <button
              type="button"
              onClick={() => setEditing(true)}
              style={{
                background: "transparent",
                color: "#59213a",
                border: 0,
                minHeight: 44,
                padding: "8px 0",
                textDecoration: "underline",
                cursor: "pointer",
              }}
            >
              Alterar preferências
            </button>
          </>
        )}
      </div>
    </section>
  );
}

function PlanCheckoutTrust({ complete = false }: { complete?: boolean }) {
  return (
    <div className="plan-checkout-trust">
      <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2 21 6v7c0 5-4.5 8-9 10-4.5-2-9-5-9-10V6Z" />
        <path d="m8 12 3 3 6-7" />
      </svg>
      <span>{complete
        ? "Compra segura · Acesso imediato · Material digital"
        : "Compra segura · Acesso digital · Pagamento único"}</span>
    </div>
  );
}

function PurchaseGuarantee() {
  return (
    <section className="gel-guarantee" aria-labelledby="gel-guarantee-title">
      <div className="gel-guarantee-main">
        <img
          className="gel-guarantee-medal"
          src="/geladinhos-garantia-7-dias.svg"
          alt=""
          width={192}
          height={192}
          loading="lazy"
          decoding="async"
        />
        <div className="gel-guarantee-copy">
          <p className="tag">Sua compra protegida</p>
          <h2 id="gel-guarantee-title">Compre com segurança.<br /><span>7 dias de garantia.</span></h2>
          <p>Se o guia não for para você, <strong>solicite o reembolso integral em até 7 dias após a compra.</strong></p>
        </div>
      </div>
      <ul className="gel-guarantee-trust" aria-label="Informações de segurança">
        <li><svg aria-hidden="true" viewBox="0 0 32 32"><path d="M16 2 28 7v10c0 7-6 11-12 15C10 28 4 24 4 17V7Z"/><path d="m10 16 4 4 8-9"/></svg><span>Compra segura</span></li>
        <li><svg aria-hidden="true" viewBox="0 0 32 32"><path d="M9 3h14v7c0 7-3 11-7 11s-7-4-7-11Z"/><path d="M9 6H3v5c0 4 4 7 8 7m12-12h6v5c0 4-4 7-8 7M16 21v7m-8 2h16"/></svg><span>Satisfação garantida</span></li>
        <li><svg aria-hidden="true" viewBox="0 0 32 32"><rect x="5" y="13" width="22" height="18" rx="4" fill="currentColor" stroke="none"/><path d="M10 13V9a6 6 0 0 1 12 0v4"/><path d="M16 20v4" stroke="#44262b"/></svg><span>Privacidade e proteção</span></li>
        <li>{/* Símbolo vetorial oficial do Manual de Uso da Marca Pix (Banco Central, v1.6). */}<svg className="gel-pix-icon" aria-hidden="true" viewBox="0 0 76.5080 76.5084" width="28" height="28" stroke="none" fill="#77B6A8"><path fill="#77B6A8" stroke="none" d="M17.4587 57.9444 C20.3737 57.9444 23.1157 56.8094 25.1777 54.7484 L36.3228 43.6044 C37.1047 42.8194 38.4688 42.8214 39.2507 43.6044 L50.4368 54.7894 C52.4977 56.8504 55.2397 57.9854 58.1547 57.9854 L60.3507 57.9854 L46.2357 72.1004 C41.8278 76.5084 34.6807 76.5084 30.2717 72.1004 L16.1157 57.9444 L17.4587 57.9444 Z"/><path fill="#77B6A8" stroke="none" d="M58.1550 18.5230 C55.2400 18.5230 52.4980 19.6580 50.4360 21.7180 L39.2510 32.9060 C38.4449 33.7120 37.1299 33.7150 36.3220 32.9050 L25.1769 21.7590 C23.1160 19.6990 20.3740 18.5640 17.4590 18.5640 L16.1169 18.5640 L30.2720 4.4080 C34.6810 0.0000 41.8279 0.0000 46.2360 4.4080 L60.3510 18.5230 L58.1550 18.5230 Z"/><path fill="#77B6A8" stroke="none" d="M4.4080 30.2721 L12.8400 21.8401 L17.4590 21.8401 C19.4700 21.8401 21.4380 22.6561 22.8590 24.0781 L34.0040 35.2231 C35.0460 36.2651 36.4170 36.7881 37.7860 36.7881 C39.1560 36.7881 40.5250 36.2651 41.5680 35.2241 L52.7550 24.0371 C54.1760 22.6151 56.1440 21.8001 58.1550 21.8001 L63.6270 21.8001 L72.1000 30.2721 C76.5080 34.6801 76.5080 41.8281 72.1000 46.2361 L63.6281 54.7081 L58.1550 54.7081 C56.1440 54.7081 54.1760 53.8931 52.7550 52.4711 L41.5690 41.2851 C39.5470 39.2661 36.0230 39.2641 34.0040 41.2861 L22.8590 52.4301 C21.4380 53.8521 19.4700 54.6681 17.4590 54.6681 L12.8390 54.6671 L4.4080 46.2361 C0.0000 41.8281 0.0000 34.6801 4.4080 30.2721 Z"/></svg><span>Pix</span></li>
      </ul>
    </section>
  );
}

function FloatingPlanLink() {
  const [placement, setPlacement] = useState<"before" | "during" | "after">("before");

  useEffect(() => {
    const heading = document.querySelector<HTMLElement>("#planos .section-head");
    const cards = document.querySelector<HTMLElement>("#planos .plans-preview");
    if (!heading || !cards) return;
    const update = () => {
      const start = heading.getBoundingClientRect().top;
      const end = cards.getBoundingClientRect().bottom;
      setPlacement(end <= 0 ? "after" : start < window.innerHeight - 80 ? "during" : "before");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("load", update);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    observer?.observe(document.body);
    observer?.observe(cards);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("load", update);
      observer?.disconnect();
    };
  }, []);

  if (placement === "during") return null;
  const passed = placement === "after";
  return (
    <a href="#planos" className="g-fixed" data-direction={passed ? "up" : "down"}>
      Ver planos <span aria-hidden="true">{passed ? "↑" : "↓"}</span>
    </a>
  );
}

export function GeladinhosPage({ onCookieChoice }: { onCookieChoice?: (choice: CookieChoice) => void }) {
  return (
    <div className="g-page" id="topo">
      <CookieNotice onChoice={onCookieChoice} />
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
              <a className="btn primary gel-hero-cta" href="#plano-completo">
                Ver Plano Completo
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
          <GelRecipeGallery />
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
        <Section id="bonus" label="INCLUSOS NO PLANO COMPLETO" heading="6 bônus pra ir além da receita." tone="tint">
          <ul className="bonus-gallery" aria-label="Seis bônus do Plano Completo">
            {bonuses.map(({ name, label, items, image, imageAlt }, index) => (
              <li className="bonus-card" key={name} data-bonus={index + 1}>
                <div className="bonus-visual">
                  <img className="bonus-drawing" src={image} alt={imageAlt} width={720} height={720} loading="lazy" decoding="async" />
                  <span className="bonus-format-label" aria-hidden="true">{label}</span>
                </div>
                <div className="bonus-copy">
                  <span className="bonus-kicker">BÔNUS {String(index + 1).padStart(2, "0")}</span>
                  <h3>{name}</h3>
                  <p className="bonus-delivers">O que você recebe</p>
                  <ul className="bonus-includes">
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </Section>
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
        <Section id="depoimentos" label="CONHERÇA O GUIA" heading="O QUE NOSSOS CLIENTES ESTÃO DIZENDO" tone="tint">
          <GelFeedbackRail />
        </Section>
        <Section
          id="planos"
          label="COMPARE OS PLANOS"
          heading="Escolha como você quer começar."
          tone="tint"
        >
          <div className="plans-preview">
            <article id="plano-completo" className="plan plan-featured">
              <p className="tag">COLEÇÃO COMPLETA + 6 BÔNUS</p>
              <h3>Plano Completo</h3>
              <figure className="plan-featured-visual">
                <picture>
                  <source type="image/avif" srcSet="/geladinhos-hero-520.avif 520w, /geladinhos-hero-1000.avif 1000w" sizes="(max-width: 620px) calc(100vw - 80px), 420px" />
                  <img src="/geladinhos-hero.webp" alt="Guia 41 Geladinhos Gourmet com sabores variados. Geladinhos Alcoólicos é um adicional opcional." width={1000} height={667} loading="lazy" decoding="async" />
                </picture>
                <figcaption>Adicional alcoólico opcional, vendido separadamente</figcaption>
              </figure>
              <ul>
                <li><span aria-hidden="true">✓</span> 41 receitas de geladinhos gourmet</li>
                <li><span aria-hidden="true">✓</span> Ingredientes, medidas e rendimento</li>
                <li><span aria-hidden="true">✓</span> Preparo ilustrado por receita</li>
              </ul>
              <div className="plan-bonus-box">
                <h4 className="plan-bonus-heading">Veja os 6 bônus exclusivos</h4>
                <ul className="plan-bonus-list" aria-label="Seis bônus na oferta do Plano Completo">
                  {bonuses.map(({ name }) => (
                    <li key={name}><span aria-hidden="true">✓</span> <span>{name}</span></li>
                  ))}
                </ul>
              </div>
              <div className="plan-featured-price">
                <p className="plan-price">R$ 19,90</p>
                <p className="plan-payment">Pagamento único</p>
              </div>
              <button type="button" className="btn primary" disabled>
                Comprar Plano Completo
              </button>
              <PlanCheckoutTrust complete />
            </article>
            <article id="plano-basico" className="plan plan-basic">
              <p className="tag">PLANO DE ENTRADA</p>
              <h3>Plano Básico</h3>
              <p className="plan-price">R$ 9,90</p>
              <p className="plan-payment">Pagamento único</p>
              <ul>
                <li>✓ Seleção inicial de receitas</li>
                <li>✓ Ingredientes, medidas e preparo</li>
                <li>✓ Material digital para consultar no celular</li>
                <li>Não inclui os bônus do Completo</li>
              </ul>
              <button type="button" className="btn secondary" disabled>
                Comprar Básico
              </button>
              <PlanCheckoutTrust />
            </article>
          </div>
          <p className="plans-preview-note">Compras ainda indisponíveis.</p>
          <PurchaseGuarantee />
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
          <GelRecipeGallery collection="alcoolicos" />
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
            <a className="btn primary gel-final-cta" href="#plano-completo">
              Ver Plano Completo <span aria-hidden="true">↑</span>
            </a>
          </div>
        </Section>
      </main>
      <FloatingPlanLink />
    </div>
  );
}
