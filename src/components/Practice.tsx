"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Pic } from "./Pic";
import { Arrow, Title } from "./bits";
import { COURSES, FREE_CLASS_URL } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

export function Practice() {
  const [active, setActive] = useState(0);
  const course = COURSES[active];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : COURSES.length - 1)) % COURSES.length;
    setActive(next);
    document.getElementById(`tab-${COURSES[next].id}`)?.focus();
  };

  return (
    <section className="frame practice" id="practice" aria-labelledby="practice-title">
      <div className="cell pr-stage" data-clip>
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={course.id}
            className="fill"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            <Pic name={course.image} alt={course.alt} sizes="(min-width: 1024px) max(52vw, 150vh), 100vw" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="pr-side">
        <div className="pr-text">
          <Title text="Meditation in motion" id="practice-title" />
          <p className="lead" data-fade>
            Awaken your somatic intelligence. Discover the soft revolution of Embodied Flow online, from anywhere.
          </p>

          <div
            className="pr-course"
            role="tabpanel"
            id="course-panel"
            aria-labelledby={`tab-${course.id}`}
            aria-live="polite"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease }}
                style={{ display: "grid", gap: 10 }}
              >
                <h3 className="h3">{course.name}</h3>
                <p className="small" style={{ maxWidth: "46ch" }}>
                  {course.text}
                </p>
                <div className="chips">
                  {course.tags.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div data-fade>
            <a className="btn btn-ink" href={FREE_CLASS_URL} target="_blank" rel="noopener noreferrer">
              Take a free taster class <Arrow />
            </a>
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Online courses" onKeyDown={onKey}>
          {COURSES.map((c, i) => (
            <button
              key={c.id}
              id={`tab-${c.id}`}
              role="tab"
              className="tab"
              aria-selected={i === active}
              aria-controls="course-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
            >
              <Pic name={c.thumb} alt="" sizes="(min-width: 1024px) max(16vw, 52vh), 33vw" />
              {i === active && (
                <motion.span className="tab-bar" layoutId="tab-bar" transition={{ duration: 0.5, ease }} />
              )}
              <span className="tab-label">{c.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
