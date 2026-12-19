import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import styles from "../geladinhos.css?url";

const title = "Geladinhos Gourmet para Vender no Verão";
const description =
  "Monte seu cardápio, calcule o rendimento por lote e descubra quanto custa cada geladinho antes de vender.";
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
    "Fichas de receitas",
    "Organize sabores, ingredientes, rendimento e tamanho da porção em um só lugar.",
  ],
  [
    "02",
    "Calculadora por lote",
    "Some ingredientes e embalagens e divida pelo número de unidades que você pode vender.",
  ],
  [
    "03",
    "Cardápio editável",
    "Monte um cardápio enxuto e atualize sabores e preços quando o custo mudar.",
  ],
];
const faq = [
  [
    "Preciso começar com muitos sabores?",
    "Não. A proposta é começar com um cardápio pequeno e ampliar conforme a procura e sua capacidade de produção.",
  ],
  [
    "A calculadora define o meu preço de venda?",
    "Não. Ela mostra o custo com os dados informados. Para definir o preço, considere também mão de obra, energia, transporte, taxas e a margem que deseja.",
  ],
  [
    "Preciso usar as mesmas embalagens do exemplo?",
    "Não. Use o custo da embalagem e o rendimento do lote que você realmente produz.",
  ],
  [
    "O material é físico ou digital?",
    "O formato previsto é digital: fichas para consulta, calculadora e cardápio editável.",
  ],
  [
    "Qual é a validade dos geladinhos?",
    "O prazo depende da receita, do processo e das condições de conservação. A prévia não estabelece validade ou protocolo de armazenamento.",
  ],
  [
    "Já posso comprar?",
    "Ainda não. Esta é uma prévia para revisão e não recebe pagamentos.",
  ],
];
const brl = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    value,
  );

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

function Sample() {
  const [produced, setProduced] = useState("30");
  const [loss, setLoss] = useState("2");
  const [ingredients, setIngredients] = useState("31.5");
  const [packing, setPacking] = useState("7");
  const valid =
    [produced, loss, ingredients, packing].every(
      (v) => v.trim() !== "" && Number.isFinite(Number(v)) && Number(v) >= 0,
    ) &&
    Number.isInteger(Number(produced)) &&
    Number.isInteger(Number(loss)) &&
    Number(produced) > Number(loss);
  const units = Number(produced) - Number(loss);
  const cost = Number(ingredients) + Number(packing);
  return (
    <div className="sample">
      <div className="sample-copy">
        <p className="tag">EXEMPLO ILUSTRATIVO</p>
        <h3>Quanto custa o seu lote?</h3>
        <p>
          Altere os números e veja o custo por unidade vendável. Neste exemplo,
          contamos todo o custo do lote, inclusive das unidades que não serão
          vendidas.
        </p>
        <small>Não inclui energia, mão de obra, taxas ou transporte.</small>
      </div>
      <div className="calc">
        <div className="fields">
          <label>
            Unidades produzidas
            <input
              type="number"
              min={1}
              step={1}
              value={produced}
              onChange={(e) => setProduced(e.target.value)}
            />
          </label>
          <label>
            Unidades perdidas
            <input
              type="number"
              min={0}
              step={1}
              value={loss}
              onChange={(e) => setLoss(e.target.value)}
            />
          </label>
          <label>
            Ingredientes (R$)
            <input
              type="number"
              min={0}
              step="0.01"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
          </label>
          <label>
            Embalagens (R$)
            <input
              type="number"
              min={0}
              step="0.01"
              value={packing}
              onChange={(e) => setPacking(e.target.value)}
            />
          </label>
        </div>
        <output aria-live="polite">
          {valid ? (
            <>
              <span>
                {units} unidades vendáveis · lote de {brl(cost)}
              </span>
              <strong>
                {brl(cost / units)} <small>por unidade</small>
              </strong>
            </>
          ) : (
            <span>
              Informe custos não negativos e uma quantidade produzida maior que
              as perdas, em unidades inteiras.
            </span>
          )}
        </output>
      </div>
    </div>
  );
}

function Index() {
  return (
    <div className="g-page" id="topo">
      <header className="hero">
        <div className="wrap">
          <a href="#topo" className="wordmark">
            <span aria-hidden="true">✦</span> GELADINHOS{" "}
            <strong>GOURMET</strong>
          </a>
          <div className="hero-inner">
            <p className="tag hero-tag">GUIA DIGITAL · PARA QUEM VENDE</p>
            <h1>
              Monte seu cardápio de geladinhos{" "}
              <em>e saiba quanto custa cada unidade.</em>
            </h1>
            <p className="lead">
              Organize receitas por lote, calcule o rendimento e monte um
              cardápio de verão com preços pensados para o seu negócio.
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
                alt="Mockup ilustrativo do guia, com geladinhos de morango, chocolate e creme, uma ficha de lote e uma calculadora"
                width={1000}
                height={590}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            <div className="actions">
              <a className="btn primary" href="#plano-completo">
                Ver Plano Completo <span aria-hidden="true">↓</span>
              </a>
              <a className="btn secondary" href="#amostras">
                Testar a calculadora
              </a>
            </div>
          </div>
        </div>
      </header>
      <main>
        <section className="benefits" aria-label="Benefícios">
          <div className="wrap benefits-inner">
            <span>✓ Rendimento por lote</span>
            <span>✓ Custo por unidade</span>
            <span>✓ Cardápio editável</span>
          </div>
        </section>
        <Section
          id="amostras"
          label="EXPERIMENTE"
          heading="Faça a conta antes de vender."
        >
          <Sample />
        </Section>
        <Section
          id="metodo"
          label="MÉTODO"
          heading="Do primeiro lote ao seu cardápio."
          tone="teal"
        >
          <p className="section-text">
            Padronize a porção, registre o que entra no lote e confira o
            rendimento real. Assim, você consegue comparar sabores antes de
            decidir o que entra no cardápio.
          </p>
          <div className="chips">
            <span>Pese</span>
            <span>Porcione</span>
            <span>Calcule</span>
            <span>Compare</span>
          </div>
        </Section>
        <Section
          id="conteudo"
          label="POR DENTRO DO KIT"
          heading="O material que organiza a sua produção."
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
          label="NA PRÁTICA"
          heading="Do preço no chute ao custo anotado."
          tone="tint"
        >
          <div className="compare">
            <article className="card">
              <h3>Sem uma ficha de lote</h3>
              <ul>
                <li>Embalagem costuma ficar fora da conta.</li>
                <li>A porção e o rendimento mudam a cada preparo.</li>
                <li>O preço começa pelo que o vizinho cobra.</li>
              </ul>
            </article>
            <article className="card highlight">
              <h3>Com a proposta do kit</h3>
              <ul>
                <li>Ingredientes e embalagens na mesma conta.</li>
                <li>Rendimento vendável registrado.</li>
                <li>Custo real como ponto de partida do preço.</li>
              </ul>
            </article>
          </div>
        </Section>
        <Section
          id="material"
          label="MATERIAL DIGITAL"
          heading="Consulte na cozinha, no celular ou no computador."
          tone="teal"
        >
          <div className="material">
            <div className="material-icon" aria-hidden="true">
              ▤
            </div>
            <p>
              Ficha para consultar durante o preparo, calculadora para atualizar
              os custos e um cardápio para mostrar os sabores. Tudo pensado para
              trabalhar com seus próprios números.
            </p>
          </div>
        </Section>
        {/* Bônus e depoimentos ficam ocultos até haver material aprovado; preservar estes pontos de inserção. */}
        <div id="bonus" hidden />
        <Section
          id="passo-a-passo"
          label="COMO USAR"
          heading="Seu primeiro cardápio em quatro etapas."
        >
          <ol className="cards steps">
            {[
              "Escolha os sabores",
              "Calcule o lote",
              "Monte o cardápio",
              "Ofereça aos clientes",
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
          heading="O kit para organizar suas vendas de verão."
          tone="tint"
        >
          <article id="plano-completo" className="plan">
            <p className="tag">ACESSO DIGITAL</p>
            <h3>Geladinhos Gourmet</h3>
            <ul>
              {contents.map(([, name]) => (
                <li key={name}>✓ {name}</li>
              ))}
            </ul>
            <button type="button" className="btn primary" disabled>
              Checkout indisponível na prévia
            </button>
          </article>
        </Section>
        <Section
          id="informacoes"
          label="INFORMAÇÕES IMPORTANTES"
          heading="Planeje com os números do seu próprio negócio."
        >
          <p className="section-text">
            Custos variam conforme região, porção e fornecedor. A simulação é
            ilustrativa, sem garantia de renda ou margem. Esta página não recebe
            pagamentos.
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
          label="GELADINHOS GOURMET"
          heading="Comece com um cardápio que você sabe precificar."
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
          <strong>Geladinhos Gourmet</strong>
          <a href="#topo">Voltar ao topo ↑</a>
        </div>
      </footer>
      <a href="#plano-completo" className="g-fixed">
        Ver Plano Completo <span aria-hidden="true">↓</span>
      </a>
    </div>
  );
}
