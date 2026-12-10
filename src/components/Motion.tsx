"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * One controller for every scroll reveal on the page. Reveals only use
 * transform, opacity and clip-path, run once, and never pin anything, so the
 * layout is identical before, during and after they play.
 */
export function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // "top bottom": fire as soon as any part enters, so items low in a
      // one-screen section never stay hidden
      const once = (trigger: Element) => ({ trigger, start: "top bottom", once: true });

      gsap.utils.toArray<HTMLElement>("[data-title]").forEach((el) => {
        gsap.to(el.querySelectorAll(".w > span"), {
          y: 0,
          yPercent: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.055,
          scrollTrigger: once(el),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        const tl = gsap.timeline({ scrollTrigger: once(el) });
        tl.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "expo.inOut" }).to(
          el.querySelectorAll("img"),
          { scale: 1, duration: 1.6, ease: "expo.out" },
          0.1,
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: Number(el.dataset.fade || 0),
          scrollTrigger: once(el),
        });
      });
    });
    return () => mm.revert();
  });

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  return null;
}
