"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Arrow, Title } from "./bits";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  // The poster is what the server renders. The video is only mounted on the
  // client when motion is allowed, so reduced-motion visitors never download it.
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlay(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".hero-media", { scale: 1.12 }, { scale: 1, duration: 2.6, ease: "expo.out" });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="frame hero" id="home" ref={root} aria-label="Embodied Flow">
      <div className="hero-media fill">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="poster"
          src="/media/hero-poster.webp"
          alt=""
          width={1280}
          height={720}
          fetchPriority="high"
          decoding="async"
        />
        {play && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/media/hero-poster.webp"
            disablePictureInPicture
            disableRemotePlayback
            aria-hidden="true"
            tabIndex={-1}
          >
            <source src="/media/hero.webm" type="video/webm" />
          </video>
        )}
      </div>

      <div className="hero-inner">
        <Title as="h1" className="h1" text="The living art of yoga" />
        <div className="hero-row">
          <p className="hero-line" data-fade="0.35">
            Somatic yoga and teacher training, where yoga, somatics and consciousness converge.
          </p>
          <div className="hero-cta" data-fade="0.5">
            <a className="btn btn-light" href="#trainings">
              Find a program <Arrow />
            </a>
            <a className="btn btn-ghost" href="#events">
              Upcoming events
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
