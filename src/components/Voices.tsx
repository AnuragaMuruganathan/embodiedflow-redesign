"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Pic } from "./Pic";
import { Arrow, Title } from "./bits";
import { VOICES } from "@/lib/content";

export function Voices() {
  const [i, setI] = useState(0);
  const v = VOICES[i];
  const step = (d: number) =>
    setI((n) => (n + d + VOICES.length) % VOICES.length);

  return (
    <section
      className="frame voices"
      id="voices"
      aria-labelledby="voices-title"
    >
      <div className="vo-main">
        <div className="vo-body">
          <Title text="What our alumni say" id="voices-title" />

          <div className="quote-wrap" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={v.name}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="quote">
                  &ldquo;{v.quote}&rdquo;
                </blockquote>
                <figcaption className="quote-by">
                  {v.name}, <span>{v.place}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>

        <div className="vo-controls" data-fade>
          <div className="names" role="group" aria-label="Choose a story">
            {VOICES.map((p, n) => (
              <button
                key={p.name}
                aria-pressed={n === i}
                onClick={() => setI(n)}
              >
                {p.name.split(" ")[0]}
              </button>
            ))}
          </div>
          <div className="arrows">
            <button
              className="arrow"
              aria-label="Previous story"
              onClick={() => step(-1)}
            >
              <Arrow dir="left" />
            </button>
            <button
              className="arrow"
              aria-label="Next story"
              onClick={() => step(1)}
            >
              <Arrow />
            </button>
          </div>
        </div>
      </div>

      <div className="cell" data-clip>
        <Pic
          name="community"
          alt="Embodied Flow graduates standing together in a circle"
          sizes="(min-width: 1024px) max(43vw, 150vh), 100vw"
          position="50% 40%"
        />
      </div>
    </section>
  );
}
