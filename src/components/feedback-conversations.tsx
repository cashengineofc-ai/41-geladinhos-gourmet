import { useState } from "react";

const feedbackImages = [
  { id: "feedback-1", src: "https://i.imgur.com/yxQuxsK.png", alt: "Imagem de feedback da oferta anterior, pendente de revisão manual" },
  { id: "feedback-2", src: "https://i.imgur.com/7H1VGmG.png", alt: "Imagem de feedback da oferta anterior, pendente de revisão manual" },
  { id: "feedback-3", src: "https://i.imgur.com/eG631mo.png", alt: "Imagem de feedback da oferta anterior, pendente de revisão manual" },
  { id: "feedback-4", src: "https://i.imgur.com/7RzROOs.png", alt: "Imagem de feedback da oferta anterior, pendente de revisão manual" },
  { id: "feedback-5", src: "https://i.imgur.com/Aciiqeq.png", alt: "Imagem de feedback da oferta anterior, pendente de revisão manual" },
  { id: "feedback-6", src: "https://i.imgur.com/hDlqxxl.png", alt: "Imagem de feedback da oferta anterior, pendente de revisão manual" },
  { id: "feedback-7", src: "https://i.imgur.com/PYzsiIp.png", alt: "Imagem de feedback da oferta anterior, pendente de revisão manual" },
  { id: "feedback-8", src: "https://i.imgur.com/N268mvh.png", alt: "Imagem de feedback da oferta anterior, pendente de revisão manual" },
] as const;

const thumbnailUrl = (src: string, size: "m" | "l") =>
  src.replace(".png", `${size}.png`);

export function FeedbackConversations() {
  const [touchPaused, setTouchPaused] = useState(false);

  const renderCards = (isCopy = false) => feedbackImages.map((feedback) => {
    const medium = thumbnailUrl(feedback.src, "m");
    const large = thumbnailUrl(feedback.src, "l");
    return <article className="fb-card" key={feedback.id}>
      <a
        className="fb-image-link"
        href={feedback.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isCopy ? undefined : `Abrir imagem: ${feedback.alt}`}
        tabIndex={isCopy ? -1 : undefined}
      >
        <img
          src={large}
          srcSet={`${medium} 320w, ${large} 640w`}
          sizes="(max-width: 480px) 78vw, (max-width: 900px) 42vw, 330px"
          alt={isCopy ? "" : feedback.alt}
          loading="lazy"
          decoding="async"
          width="400"
          height="300"
        />
      </a>
    </article>;
  });

  return <section className="feedback-conversations" id="depoimentos" aria-label="Conteúdo do PEDI360 e imagens pendentes de revisão manual">
    <style>{styles}</style>
    <div className="fb-inner">
      <header className="fb-heading">
        <span className="fb-eyebrow"># PEDI360</span>
        <h2>Conheça uma nova experiência de aprendizagem visual em Pediatria.</h2>
        <p>Recursos de aprendizagem visual em Pediatria. Imagens antigas pendentes de revisão manual.</p>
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
