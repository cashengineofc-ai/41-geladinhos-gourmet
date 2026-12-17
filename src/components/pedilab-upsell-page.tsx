import { useCallback, useEffect, useRef, useState } from "react";
import { Activity, BookOpen, Check, FlaskConical, ShieldCheck } from "lucide-react";
import { pediLabUpsell } from "../lib/pedilab-config";

const focusAreas = [
  { title: "Hemograma pediátrico", text: "Organize conceitos de hemácias, leucócitos, plaquetas e índices hematimétricos.", Icon: Activity },
  { title: "Gasometria", text: "Revise os fundamentos de equilíbrio ácido-base e os elementos da análise.", Icon: FlaskConical },
  { title: "Eletrólitos e minerais", text: "Estude sódio, potássio, cálcio, magnésio e suas alterações.", Icon: Check },
  { title: "Marcadores laboratoriais", text: "Conheça conceitos ligados à investigação inflamatória e infecciosa.", Icon: ShieldCheck },
];

const modules = [
  ["01", "Hemograma Pediátrico", 12],
  ["02", "Anemias e Alterações Hematológicas", 10],
  ["03", "Marcadores Inflamatórios e Infecciosos", 8],
  ["04", "Função Renal", 8],
  ["05", "Função Hepática", 8],
  ["06", "Eletrólitos e Minerais", 8],
  ["07", "Gasometria e Equilíbrio Ácido-Base", 10],
  ["08", "Urinálise e Urocultura", 7],
  ["09", "Coagulação e Hemostasia", 6],
  ["10", "Exames Metabólicos e Glicêmicos", 6],
] as const;

const bonuses = [
  { name: "LAB POCKET", title: "20 tabelas de referência laboratorial pediátrica", text: "Material educacional organizado por exame, faixa etária, unidade e metodologia de referência." },
  { name: "LAB CHALLENGE", title: "30 exercícios comentados", text: "Exercícios simulados para revisar e desenvolver o raciocínio de interpretação." },
  { name: "LAB FLOW", title: "15 fluxogramas de raciocínio laboratorial", text: "Esquemas visuais que conectam achados laboratoriais aos conhecimentos estudados." },
];

const pedi360Bonuses = [
  {
    number: "01",
    title: "Casos clínicos em Pediatria",
    text: "Raciocínio clínico e tomada de decisão para situações pediátricas.",
    image: "/pedi-bonus-01.webp",
    alt: "Capa do Bônus 01: Casos clínicos em Pediatria",
  },
  {
    number: "02",
    title: "Guia de medicamentos na urgência",
    text: "Doses, diluição e condutas práticas para a urgência pediátrica.",
    image: "/pedi-bonus-02.webp",
    alt: "Capa do Bônus 02: Guia de medicamentos na urgência pediátrica",
  },
  {
    number: "03",
    title: "Fluxogramas de conduta pediátrica",
    text: "Decisões rápidas para organizar o atendimento inicial.",
    image: "/pedi-bonus-03.webp",
    alt: "Capa do Bônus 03: Fluxogramas de conduta pediátrica",
  },
  {
    number: "04",
    title: "Checklists de atendimento pediátrico",
    text: "Avaliação inicial, triagem, gravidade e monitorização.",
    image: "/pedi-bonus-04.webp",
    alt: "Capa do Bônus 04: Checklists de atendimento pediátrico",
  },
  {
    number: "05",
    title: "Diagnósticos diferenciais em Pediatria",
    text: "Compare quadros semelhantes com mais clareza e segurança.",
    image: "/pedi-bonus-05.webp",
    alt: "Capa do Bônus 05: Diagnósticos diferenciais em Pediatria",
  },
  {
    number: "06",
    title: "Interpretação de exames na Pediatria",
    text: "Leitura prática para urgências e emergências pediátricas.",
    image: "/pedi-bonus-06.webp",
    alt: "Capa do Bônus 06: Interpretação de exames na Pediatria",
  },
];

const questions = [
  ["O PEDI LAB é obrigatório?", "Não. É uma oferta complementar e opcional. Sua compra original do PEDI360 não depende desta decisão."],
  ["O PEDI LAB é diferente do PEDI360?", "Sim. O PEDI360 aborda urgências e emergências pediátricas. O PEDI LAB é voltado à interpretação educacional de exames laboratoriais."],
  ["Preciso pagar mensalidade?", "Não. A oferta planejada é de pagamento único por R$ 37,90."],
  ["Como recebo o material?", "Após a confirmação do pagamento do PEDI LAB, as instruções de acesso serão enviadas pela plataforma de pagamento."],
  ["Posso acessar pelo celular?", "O material digital foi planejado para acesso em celular, tablet e computador."],
  ["O material substitui protocolos clínicos?", "Não. É um recurso educacional complementar e não substitui referências laboratoriais específicas, diretrizes atualizadas ou julgamento profissional."],
];

function OfferActions({ onExit }: { onExit: () => boolean }) {
  const [message, setMessage] = useState("");
  const checkoutReady = pediLabUpsell.enabled && Boolean(pediLabUpsell.checkoutUrl);

  const acceptOffer = () => {
    if (!checkoutReady) return;
    const target = new URL(pediLabUpsell.checkoutUrl);
    // Cash Engine sends the paid-order funnel context in the URL fragment.
    const current = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const funnel = current.get("ce_funnel");
    if (funnel && current.get("ce_step") === "upsell") {
      target.hash = new URLSearchParams({ ce_funnel: funnel, ce_step: "upsell" }).toString();
    }
    window.location.assign(target.toString());
  };

  const declineOffer = () => {
    if (onExit()) return;
    if (pediLabUpsell.thankYouPageUrl) {
      window.location.assign(pediLabUpsell.thankYouPageUrl);
      return;
    }
    setMessage("Tudo certo. A oferta é opcional e sua compra original do PEDI360 continua válida.");
  };

  return (
    <div className="pedilab-actions">
      <button className="pedilab-primary-button" type="button" onClick={acceptOffer} disabled={!checkoutReady}>
        SIM, QUERO ADICIONAR O PEDI LAB
      </button>
      <p className="pedilab-action-note" role="status">
        {checkoutReady
          ? "Compra complementar • pagamento único • condições apresentadas no checkout"
          : "Oferta em preparação. O checkout oficial ainda não foi conectado; nenhuma cobrança será iniciada."}
      </p>
      <button className="pedilab-decline-button" type="button" onClick={declineOffer}>
        Não, obrigado. Quero continuar apenas com os produtos que já adquiri.
      </button>
      {message && <p className="pedilab-decline-message" role="status">{message}</p>}
    </div>
  );
}

export function PedilabUpsellPage() {
  const exitDialog = useRef<HTMLDialogElement>(null);
  const alreadyShown = useRef(false);
  const openExit = useCallback(() => {
    if (window.location.pathname !== "/upsell/pedilab" ||
        new URLSearchParams(window.location.search).has("ce_preview") ||
        alreadyShown.current || !exitDialog.current?.showModal) return false;
    try {
      if (window.sessionStorage.getItem("pedilab-exit-1990") === "1") return false;
      window.sessionStorage.setItem("pedilab-exit-1990", "1");
    } catch {
      // Keep one offer per page view even when session storage is unavailable.
    }
    alreadyShown.current = true;
    exitDialog.current.showModal();
    return true;
  }, []);

  useEffect(() => {
    function pointerExit(event: MouseEvent) {
      if (event.clientY <= 0 && event.relatedTarget === null) openExit();
    }
    document.addEventListener("mouseout", pointerExit);
    return () => document.removeEventListener("mouseout", pointerExit);
  }, [openExit]);

  function acceptExit() {
    const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const token = params.get("ce_funnel");
    const original = new URL(pediLabUpsell.checkoutUrl);
    if (token && params.get("ce_step") === "upsell") {
      const bridge = new URL("/pos-compra", original.origin);
      bridge.hash = new URLSearchParams({ ce_funnel: token, ce_step: "upsell", ce_discount: "pedi-lab" }).toString();
      window.location.assign(bridge.toString());
      return;
    }
    if (params.has("ce_funnel") || params.has("ce_step")) return;
    window.location.assign(new URL("/checkout/0d8e933f-3f98-47bb-9b19-08edb68c89dc", original.origin).toString());
  }

  return (
    <main className="pedilab-page">
      <dialog
        ref={exitDialog}
        aria-labelledby="pedilab-exit-title"
        style={{ width: "min(92vw, 28rem)", position: "fixed", margin: "auto", border: 0, borderRadius: "1rem", background: "#f8f6f2", color: "#123b3b", padding: "1.4rem", boxShadow: "0 18px 64px #10262680" }}
      >
        <h2 id="pedilab-exit-title" style={{ fontWeight: 800, fontSize: "1.4rem", marginBottom: ".6rem" }}>Antes de sair: PEDI LAB por R$ 19,90</h2>
        <p style={{ marginBottom: "1rem" }}>O mesmo material, com pagamento único. Esta oferta é opcional.</p>
        <button className="pedilab-primary-button" type="button" onClick={acceptExit}>Quero aproveitar por R$ 19,90</button>
        <button className="pedilab-decline-button" type="button" onClick={() => exitDialog.current?.close()}>Não, obrigado</button>
      </dialog>
      <div className="pedilab-topline">
        <div className="pedilab-container pedilab-topline-inner">
          <span className="pedilab-brand"><FlaskConical size={18} aria-hidden="true" /> PEDI LAB</span>
          <span>Oferta complementar e opcional</span>
        </div>
      </div>

      <section className="pedilab-hero">
        <div className="pedilab-container pedilab-hero-grid">
          <div className="pedilab-hero-copy">
            <p className="pedilab-kicker">AMPLIE SUA BIBLIOTECA DE ESTUDOS</p>
            <h1>
              Compreender as doenças é importante.
              <span>Compreender os exames também.</span>
            </h1>
            <p className="pedilab-lede">
              O PEDI360 aborda urgências e emergências pediátricas. O PEDI LAB complementa seus estudos com uma biblioteca visual dedicada à interpretação de exames laboratoriais.
            </p>
            <div className="pedilab-product-name">
              <strong>PEDI LAB</strong>
              <span>Sistema Visual de Interpretação de Exames Laboratoriais Pediátricos</span>
            </div>
            <div className="pedilab-price-row">
              <span>Pagamento único</span>
              <strong>R$ 37,90</strong>
            </div>
            <OfferActions onExit={openExit} />
          </div>

          <figure className="pedilab-mockup">
            <a href="/pedi-lab-bundle-transparent.webp" target="_blank" rel="noreferrer" aria-label="Ampliar mockup do conjunto de materiais PEDI LAB">
              <img
                src="/pedi-lab-bundle-transparent.webp"
                alt="Conjunto PEDI LAB com guia central e cadernos temáticos de hemograma, gasometria, eletrólitos, função renal, inflamação e urinálise."
                width={1448}
                height={1086}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </a>
            <figcaption>Mockup ilustrativo da biblioteca PEDI LAB.</figcaption>
          </figure>
        </div>
        <div className="pedilab-container pedilab-stat-row" aria-label="Conteúdo planejado">
          <div><strong>83</strong><span>fichas visuais</span></div>
          <div><strong>10</strong><span>módulos especializados</span></div>
          <div><strong>3</strong><span>bônus complementares</span></div>
        </div>
      </section>

      <section className="pedilab-section pedilab-section-light">
        <div className="pedilab-container">
          <header className="pedilab-section-heading">
            <p className="pedilab-kicker">CONHECIMENTO EM CONTEXTO</p>
            <h2>O exame laboratorial também faz parte da compreensão do quadro clínico.</h2>
            <p>Organize conceitos de exames pediátricos em uma biblioteca visual estruturada para apoiar sua aprendizagem.</p>
          </header>
          <div className="pedilab-focus-grid">
            {focusAreas.map(({ title, text, Icon }) => (
              <article className="pedilab-focus-card" key={title}>
                <span className="pedilab-icon"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pedilab-section pedilab-topics-section" id="conteudos">
        <div className="pedilab-container">
          <header className="pedilab-section-heading">
            <p className="pedilab-kicker">TEMAS DA BIBLIOTECA</p>
            <h2>Visualize os principais eixos do PEDI LAB.</h2>
            <p>Os materiais internos serão disponibilizados após a produção e revisão editorial do produto.</p>
          </header>
          <div className="pedilab-topic-strip">
            {[
              "Hemograma pediátrico",
              "Anemias e alterações hematológicas",
              "Gasometria arterial",
              "Eletrólitos e minerais",
              "Marcadores inflamatórios",
              "Função renal e hepática",
            ].map((topic, index) => (
              <article className="pedilab-topic-card" key={topic}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{topic}</h3>
                <p>Conteúdo educacional planejado para estudo visual.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pedilab-section pedilab-section-light">
        <div className="pedilab-container">
          <header className="pedilab-section-heading">
            <p className="pedilab-kicker">83 FICHAS VISUAIS</p>
            <h2>10 módulos especializados.</h2>
            <p>Uma estrutura compacta para percorrer diferentes grupos de exames laboratoriais pediátricos.</p>
          </header>
          <div className="pedilab-module-grid">
            {modules.map(([number, title, count]) => (
              <article className="pedilab-module-card" key={number}>
                <span className="pedilab-module-number">{number}</span>
                <div><h3>{title}</h3><p>{count} fichas visuais</p></div>
                <BookOpen size={18} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pedilab-section pedilab-bonus-section">
        <div className="pedilab-container">
          <header className="pedilab-section-heading">
            <p className="pedilab-kicker">3 BÔNUS COMPLEMENTARES</p>
            <h2>Mais 65 conteúdos educacionais para revisar.</h2>
          </header>
          <div className="pedilab-bonus-grid">
            {bonuses.map((bonus, index) => (
              <article className="pedilab-bonus-card" key={bonus.name}>
                <span className="pedilab-bonus-label">BÔNUS 0{index + 1}</span>
                <p className="pedilab-bonus-name">{bonus.name}</p>
                <h3>{bonus.title}</h3>
                <p>{bonus.text}</p>
              </article>
            ))}
          </div>
          <p className="pedilab-total-note"><Check size={18} aria-hidden="true" /> 83 fichas + 65 conteúdos dos bônus = 148 unidades educacionais planejadas.</p>
        </div>
      </section>

      <section className="pedilab-section pedilab-pedi360-bonus-section">
        <div className="pedilab-container">
          <header className="pedilab-section-heading">
            <p className="pedilab-kicker">BÔNUS JÁ INCLUÍDOS NO PEDI360</p>
            <h2>Seis bônus visuais para ampliar sua preparação.</h2>
            <p>O Plano Completo do PEDI360 inclui materiais complementares para revisar casos, condutas, medicamentos, diagnósticos diferenciais e exames.</p>
          </header>
          <div className="pedilab-pedi360-bonus-grid">
            {pedi360Bonuses.map((bonus) => (
              <article className="pedilab-pedi360-bonus-card" key={bonus.number}>
                <a href={bonus.image} target="_blank" rel="noreferrer" aria-label={`Ampliar capa do Bônus ${bonus.number}`}>
                  <img src={bonus.image} alt={bonus.alt} width={1254} height={1254} loading="lazy" decoding="async" />
                </a>
                <div className="pedilab-pedi360-bonus-copy">
                  <span>BÔNUS {bonus.number}</span>
                  <h3>{bonus.title}</h3>
                  <p>{bonus.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pedilab-section pedilab-section-light">
        <div className="pedilab-container">
          <header className="pedilab-section-heading">
            <p className="pedilab-kicker">DOIS PRODUTOS COMPLEMENTARES</p>
            <h2>Uma experiência de estudos mais completa.</h2>
          </header>
          <div className="pedilab-compare-grid">
            <article className="pedilab-compare-card">
              <span className="pedilab-compare-label">URGÊNCIAS E EMERGÊNCIAS</span>
              <h3>PEDI360</h3>
              <ul>
                <li>Anatomia e fisiopatologia</li>
                <li>Manifestações clínicas</li>
                <li>Diagnósticos diferenciais</li>
                <li>Casos clínicos e revisão visual</li>
              </ul>
            </article>
            <article className="pedilab-compare-card pedilab-compare-featured">
              <span className="pedilab-compare-label">INTERPRETAÇÃO LABORATORIAL</span>
              <h3>PEDI LAB</h3>
              <ul>
                <li>Hemogramas e alterações hematológicas</li>
                <li>Gasometria e eletrólitos</li>
                <li>Marcadores laboratoriais</li>
                <li>Funções renal e hepática</li>
              </ul>
            </article>
          </div>
          <p className="pedilab-complement-note">O PEDI LAB é opcional. A decisão não altera os materiais do PEDI360 que você já adquiriu.</p>
        </div>
      </section>

      <section className="pedilab-section pedilab-guarantee">
        <div className="pedilab-container pedilab-guarantee-inner">
          <span className="pedilab-guarantee-icon"><ShieldCheck size={30} aria-hidden="true" /></span>
          <div>
            <p className="pedilab-kicker">INFORMAÇÃO TRANSPARENTE</p>
            <h2>Condições de acesso e garantia no checkout oficial.</h2>
            <p>Consulte as condições de acesso e reembolso no checkout oficial antes de concluir a compra.</p>
          </div>
        </div>
      </section>

      <section className="pedilab-section pedilab-faq-section" id="duvidas">
        <div className="pedilab-container pedilab-faq-layout">
          <header className="pedilab-section-heading">
            <p className="pedilab-kicker">DÚVIDAS FREQUENTES</p>
            <h2>Saiba como funciona a oferta complementar.</h2>
          </header>
          <div className="pedilab-faq-list">
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<span aria-hidden="true">+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pedilab-final-offer">
        <div className="pedilab-container pedilab-final-card">
          <p className="pedilab-kicker">PEDI LAB • OFERTA COMPLEMENTAR</p>
          <h2>Complete sua experiência de aprendizagem.</h2>
          <p>83 fichas visuais, 10 módulos e 3 bônus complementares.</p>
          <div className="pedilab-final-price">R$ 37,90 <span>pagamento único</span></div>
          <OfferActions onExit={openExit} />
          <p className="pedilab-educational-note">Material educacional complementar. Não substitui protocolos clínicos, referências laboratoriais ou julgamento profissional.</p>
        </div>
      </section>

      <footer className="pedilab-footer">
        PEDI LAB • Conteúdo educacional digital complementar ao PEDI360.
      </footer>
    </main>
  );
}
