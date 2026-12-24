import { useEffect, type RefObject } from "react";

/** Keep moving on hover; suspend only while a pointer is held or keyboard pause is requested. */
export function useAutoScrollRail(
  viewport: RefObject<HTMLElement | null>,
  loopStart: RefObject<HTMLElement | null>,
  speed: number,
) {
  useEffect(() => {
    const rail = viewport.current;
    if (!rail) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let fraction = 0;
    let heldPointer: number | null = null;
    let touching = false;
    let keyboardPaused = false;
    let visible = true;
    function tick(now: number) {
      frame = 0;
      const elapsed = last ? Math.min(50, now - last) : 0;
      last = now;
      if (!document.hidden && !media.matches && visible &&
          heldPointer === null && !touching && !keyboardPaused) {
        fraction += elapsed * speed / 1000;
        const delta = Math.floor(fraction);
        if (delta) {
          fraction -= delta;
          const boundary = loopStart.current?.offsetLeft ?? 0;
          const next = rail.scrollLeft + delta;
          rail.scrollLeft = boundary > 0 && next >= boundary ? next % boundary : next;
        }
      }
      if (!media.matches && visible && !document.hidden) frame = window.requestAnimationFrame(tick);
    }
    const sync = () => {
      if (media.matches || document.hidden || !visible) {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      } else if (!frame) {
        last = 0;
        frame = window.requestAnimationFrame(tick);
      }
    };
    const down = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      heldPointer = event.pointerId ?? 0;
    };
    const up = (event: PointerEvent) => {
      if (heldPointer === (event.pointerId ?? 0)) heldPointer = null;
    };
    const touchDown = () => { touching = true; };
    const touchUp = () => { touching = false; heldPointer = null; };
    const clear = () => { touching = false; heldPointer = null; };
    const keydown = (event: KeyboardEvent) => {
      if (event.target !== rail) return;
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        keyboardPaused = !keyboardPaused;
        rail.dataset.motionPaused = String(keyboardPaused);
      }
    };
    const observer = typeof IntersectionObserver === "undefined" ? null :
      new IntersectionObserver(([entry]) => { visible = Boolean(entry?.isIntersecting); sync(); });
    observer?.observe(rail);
    rail.addEventListener("pointerdown", down, { passive: true });
    rail.addEventListener("touchstart", touchDown, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointercancel", up, { passive: true });
    window.addEventListener("touchend", touchUp, { passive: true });
    window.addEventListener("touchcancel", touchUp, { passive: true });
    window.addEventListener("blur", clear);
    rail.addEventListener("keydown", keydown);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      rail.removeEventListener("pointerdown", down);
      rail.removeEventListener("touchstart", touchDown);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("touchend", touchUp);
      window.removeEventListener("touchcancel", touchUp);
      window.removeEventListener("blur", clear);
      rail.removeEventListener("keydown", keydown);
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [viewport, loopStart, speed]);
}
