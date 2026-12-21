import { useEffect, useRef, useState } from "react";

// Curadoria da esteira: 4 WhatsApp, 4 Instagram e 3 Messenger.
const feedbacks = [1, 7, 12, 3, 8, 13, 5, 10, 15, 22, 11];
const copies = feedbacks.slice(0, 5);
const caption = "Conversa e foto ilustrativas. Não é um depoimento real.";
const speed = 18; // CSS pixels per second.

export function GelFeedbackRail() {
  const viewport = useRef<HTMLDivElement>(null);
  const loopStart = useRef<HTMLLIElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const hovering = useRef(false);
  const touching = useRef(false);
  const focused = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const rail = viewport.current;
    if (!rail || userPaused || reducedMotion) return;
    let frame = 0;
    let previous = 0;
    let fraction = 0;
    const tick = (now: number) => {
      if (previous && !document.hidden && !hovering.current && !touching.current && !focused.current) {
        fraction += Math.min(50, now - previous) * speed / 1000;
        const pixels = Math.floor(fraction);
        if (pixels > 0) {
          fraction -= pixels;
          const boundary = loopStart.current?.offsetLeft ?? 0;
          const left = rail.scrollLeft + pixels;
          rail.scrollLeft = boundary > 0 && left >= boundary ? left - boundary : left;
        }
      }
      previous = now;
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [reducedMotion, userPaused]);

  const move = (sign: number) => {
    const rail = viewport.current;
    const nextCard = rail?.querySelector<HTMLElement>("li:nth-child(2)");
    if (!rail || !nextCard) return;
    rail.scrollBy({ left: sign * nextCard.offsetLeft, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <div className="gel-feedback">
      <p id="gel-feedback-note" className="gel-feedback-note">
        Estas conversas são simulações com fotos ilustrativas, não depoimentos de clientes.
      </p>
      <div className="gel-feedback-controls" aria-label="Controles da esteira">
        <button type="button" onClick={() => move(-1)} aria-label="Conversas anteriores">‹</button>
        {!reducedMotion && (
          <button type="button" onClick={() => setUserPaused((paused) => !paused)}>
            {userPaused ? "Retomar" : "Pausar"}
          </button>
        )}
        <button type="button" onClick={() => move(1)} aria-label="Próximas conversas">›</button>
      </div>
      <div
        ref={viewport}
        className="gel-feedback-viewport"
        role="region"
        aria-label="Esteira de conversas simuladas"
        aria-describedby="gel-feedback-note"
        tabIndex={0}
        onPointerEnter={(event) => { if (event.pointerType !== "touch") hovering.current = true; }}
        onPointerLeave={() => { hovering.current = false; }}
        onTouchStart={() => { touching.current = true; }}
        onTouchEnd={() => { touching.current = false; }}
        onTouchCancel={() => { touching.current = false; }}
        onFocus={() => { focused.current = true; }}
        onBlur={() => { focused.current = false; }}
      >
        <ul className="gel-feedback-track">
          {[...feedbacks, ...copies].map((number, index) => {
            const duplicate = index >= feedbacks.length;
            return (
              <li key={index} ref={index === feedbacks.length ? loopStart : undefined} aria-hidden={duplicate || undefined}>
                <figure>
                  <img
                    src={`/gel-feedback-${String(number).padStart(2, "0")}.webp`}
                    alt={duplicate ? "" : `Conversa simulada ${index + 1} sobre o guia 41 Geladinhos Gourmet`}
                    width={780}
                    height={1386}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                  <figcaption>{caption}</figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
