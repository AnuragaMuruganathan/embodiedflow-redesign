"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Pic } from "./Pic";
import { Arrow, Coil, Title } from "./bits";
import { EVENTS, dateRange } from "@/lib/content";

export function Events() {
  const [active, setActive] = useState(0);
  const ev = EVENTS[active];

  return (
    <section className="frame events" id="events" aria-labelledby="events-title">
      <div className="cell ev-media" data-clip>
        <AnimatePresence initial={false}>
          <motion.div
            key={ev.image}
            className="fill"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Pic name={ev.image} alt={ev.alt} sizes="(min-width: 1024px) max(43vw, 150vh), 100vw" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="ev-main">
        <div className="ev-head">
          <Title text="Upcoming events" id="events-title" />
          <p className="lead" data-fade>
            Trainings, immersions, retreats and online series with Tara Judelle.
          </p>
        </div>

        <ul className="ledger" data-fade>
          {EVENTS.map((e, i) => (
            <li key={e.title}>
              <button
                aria-pressed={i === active}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <Coil />
                <span>
                  <span className="ev-title">{e.title}</span>
                  <span className="ev-place">{e.place}</span>
                </span>
                <span className="ev-date">{dateRange(e.start, e.end)}</span>
              </button>
            </li>
          ))}
        </ul>

        <div data-fade>
          <a className="btn btn-mauve" href="#contact" data-enquire={`${ev.title} (${dateRange(ev.start, ev.end)})`}>
            Reserve your place <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
