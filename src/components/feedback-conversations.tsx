import { useState } from "react";

const feedbackImages = [
  { id: "whatsapp-thiago", src: "/feedbacks/whatsapp-thiago.webp", alt: "Conversa no WhatsApp com Dr. Thiago Lima sobre agilidade na rotina de plantões" },
  { id: "whatsapp-camila", src: "/feedbacks/whatsapp-camila.webp", alt: "Conversa no WhatsApp com Camila Andrade sobre algoritmos de emergência" },
  { id: "whatsapp-rafael", src: "/feedbacks/whatsapp-rafael.webp", alt: "Conversa no WhatsApp com Dr. Rafael Menezes sobre mapas visuais para revisão" },
  { id: "whatsapp-gabriel", src: "/feedbacks/whatsapp-gabriel.webp", alt: "Conversa no WhatsApp com Gabriel Nunes sobre organização e revisão do conteúdo" },
  { id: "whatsapp-paula", src: "/feedbacks/whatsapp-paula.webp", alt: "Conversa no WhatsApp com Dra. Paula Rocha sobre praticidade na rotina clínica" },
  { id: "instagram-henrique", src: "/feedbacks/instagram-henrique.webp", alt: "Mensagem de Dr. Henrique Almeida sobre praticidade nos plantões" },
  { id: "instagram-renata", src: "/feedbacks/instagram-renata.webp", alt: "Mensagem de Dra. Renata Carvalho sobre praticidade e economia de tempo" },
  { id: "instagram-gustavo", src: "/feedbacks/instagram-gustavo.webp", alt: "Mensagem de Gustavo Rocha sobre design e revisão do material" },
  { id: "instagram-eduardo", src: "/feedbacks/instagram-eduardo.webp", alt: "Mensagem de Dr. Eduardo Vasconcelos sobre mapas de revisão" },
  { id: "instagram-fernanda", src: "/feedbacks/instagram-fernanda.webp", alt: "Mensagem de Fernanda Pires sobre algoritmos de emergência na residência" },
] as const;

export function FeedbackConversations() {
  const [touchPaused, setTouchPaused] = useState(false);

  const renderCards = (isCopy = false) => feedbackImages.map((feedback) => (
    <article className="fb-card" key={feedback.id}>
      <a
        className="fb-image-link"
        href={feedback.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isCopy ? undefined : `Abrir imagem: ${feedback.alt}`}
        tabIndex={isCopy ? -1 : undefined}
      >
        <img
          src={feedback.src}
          alt={isCopy ? "" : feedback.alt}
          loading="lazy"
          decoding="async"
          width="660"
          height="1173"
        />
      </a>
    </article>
  ));

  return <section className="feedback-conversations" id="depoimentos" aria-label="Depoimentos sobre o material de estudo PEDI360">
    <style>{styles}</style>
    <div className="fb-inner">
      <header className="fb-heading">
        <span className="fb-eyebrow"># PEDI360</span>
        <h2>Conheça uma nova experiência de aprendizagem visual em Pediatria.</h2>
        <p>Relatos sobre organização visual, revisão e apoio à rotina de estudos e atendimento.</p>
      </header>
      <div
        className={`fb-marquee${touchPaused ? " is-touch-paused" : ""}`}
        onTouchStart={() => setTouchPaused(true)}
        onTouchEnd={() => setTouchPaused(false)}
        onTouchCancel={() => setTouchPaused(false)}
      >
        <div className="fb-track">
          <div className="fb-group">{renderCards()}</div>
          <div className="fb-group" aria-hidden="true">{renderCards(true)}</div>
        </div>
      </div>
    </div>
  </section>;
}

const styles = `
.feedback-conversations{padding:clamp(48px,6vw,88px) 20px;background:var(--pedi-bg-light);color:var(--pedi-primary);content-visibility:auto;contain-intrinsic-size:auto 800px}
.fb-inner{width:min(1440px,100%);margin:0 auto}
.fb-heading{text-align:center;margin:0 auto 38px;max-width:760px}
.fb-eyebrow{display:inline-block;margin-bottom:10px;color:var(--pedi-secondary);font-size:11px;font-weight:850;letter-spacing:.14em}
.fb-heading h2{margin:0;color:var(--pedi-primary);font-size:clamp(30px,4vw,48px);line-height:1.08;letter-spacing:-.04em}
.fb-heading p{margin:13px 0 0;color:var(--pedi-text-secondary);font-size:15px;line-height:1.6}
.fb-marquee{overflow:hidden}
.fb-track{display:flex;width:max-content;animation:fb-scroll 52s linear infinite;will-change:transform}
.fb-group{display:flex;flex:none;align-items:flex-start;gap:20px;padding-right:20px}
.fb-card{flex:0 0 clamp(230px,26vw,330px);overflow:hidden;border:1px solid var(--pedi-border-light);border-radius:14px;background:var(--pedi-surface);box-shadow:0 12px 30px color-mix(in srgb,var(--pedi-primary) 7.1%,transparent);transition:transform .2s,box-shadow .2s}
.fb-card:hover{transform:translateY(-3px);box-shadow:0 18px 36px color-mix(in srgb,var(--pedi-primary) 11%,transparent)}
.fb-image-link{display:block}
.fb-card img{display:block;width:100%;height:auto;object-fit:contain}
.fb-marquee:hover .fb-track,.fb-marquee:focus-within .fb-track,.fb-marquee.is-touch-paused .fb-track{animation-play-state:paused}
@keyframes fb-scroll{to{transform:translateX(-50%)}}
@media(max-width:900px){.fb-card{flex-basis:42vw}}
@media(max-width:480px){.feedback-conversations{padding-inline:14px}.fb-group{gap:10px;padding-right:10px}.fb-card{flex-basis:78vw;border-radius:10px}}
@media(prefers-reduced-motion:reduce){.fb-marquee{overflow-x:auto}.fb-track{animation:none;will-change:auto}}
`;

