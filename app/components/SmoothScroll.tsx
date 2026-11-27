"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let generation = 0;

    async function update() {
      const current = ++generation;
      dispose?.();
      dispose = undefined;

      if (reducedMotion.matches) return;

      const { default: Lenis } = await import("lenis");
      if (current !== generation || reducedMotion.matches) return;

      const lenis = new Lenis({ autoRaf: true });

      function onLinkClick(event: MouseEvent) {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          !(event.target instanceof Element)
        ) return;

        const href = event.target.closest<HTMLAnchorElement>('a[href^="#"]')?.hash;
        if (!href) return;

        const target = document.getElementById(href.slice(1));
        if (!target) return;

        event.preventDefault();
        if (window.location.hash !== href) {
          window.history.pushState(null, "", href);
        }

        target.focus({ preventScroll: true });
        lenis.scrollTo(target, { duration: 0.8 });
      }

      function onHistoryNavigation() {
        lenis.stop();
        lenis.start();
      }

      document.addEventListener("click", onLinkClick);
      window.addEventListener("popstate", onHistoryNavigation);
      window.addEventListener("hashchange", onHistoryNavigation);
      dispose = () => {
        document.removeEventListener("click", onLinkClick);
        window.removeEventListener("popstate", onHistoryNavigation);
        window.removeEventListener("hashchange", onHistoryNavigation);
        lenis.destroy();
      };
    }

    void update();
    reducedMotion.addEventListener("change", update);

    return () => {
      generation++;
      reducedMotion.removeEventListener("change", update);
      dispose?.();
    };
  }, []);

  return null;
}
