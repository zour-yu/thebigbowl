"use client";

import { useEffect } from "react";

const HEADER_OFFSET = 72;
const SCROLL_DURATION_MS = 650;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function SmoothScroll() {
  useEffect(() => {
    let rafId: number | null = null;

    const cancelScroll = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest('a[href^="#"]');
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const destination = document.getElementById(hash.slice(1));
      if (!destination) return;

      event.preventDefault();
      cancelScroll();

      const startY = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const rawTargetY =
        destination.getBoundingClientRect().top + startY - HEADER_OFFSET;
      const targetY = Math.min(Math.max(0, rawTargetY), maxScroll);
      const distance = targetY - startY;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion || Math.abs(distance) < 4) {
        window.scrollTo({ top: targetY, behavior: "instant" });
        window.history.pushState(null, "", hash);
        return;
      }

      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / SCROLL_DURATION_MS, 1);
        const eased = easeInOutCubic(progress);

        window.scrollTo({
          top: startY + distance * eased,
          behavior: "instant",
        });

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          rafId = null;
          window.history.pushState(null, "", hash);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("wheel", cancelScroll, { passive: true });
    window.addEventListener("touchstart", cancelScroll, { passive: true });

    return () => {
      cancelScroll();
      document.removeEventListener("click", handleClick);
      window.removeEventListener("wheel", cancelScroll);
      window.removeEventListener("touchstart", cancelScroll);
    };
  }, []);

  return null;
}
