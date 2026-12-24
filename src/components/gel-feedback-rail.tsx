import { useRef } from "react";
import { useAutoScrollRail } from "../lib/auto-scroll-rail";

// Curadoria da esteira: 4 WhatsApp, 4 Instagram e 3 Messenger.
const feedbacks = [1, 7, 12, 3, 8, 13, 5, 10, 15, 22, 11];
const copies = feedbacks.slice(0, 5);
const caption = "Conversa simulada · não é uma avaliação real.";
const speed = 18; // CSS pixels per second.

export function GelFeedbackRail() {
  const viewport = useRef<HTMLDivElement>(null);
  const loopStart = useRef<HTMLLIElement>(null);
  useAutoScrollRail(viewport, loopStart, speed);

  return (
    <div className="gel-feedback">
      <p id="gel-feedback-note" className="gel-rail-sr-only">
        Segure para pausar e solte para continuar. Pelo teclado, use Espaço ou Enter para pausar ou retomar.
        As conversas são exemplos simulados, não avaliações reais.
      </p>
      <div
        ref={viewport}
        className="gel-feedback-viewport"
        role="region"
        aria-label="Esteira de exemplos de conversas"
        aria-describedby="gel-feedback-note"
        tabIndex={0}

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
