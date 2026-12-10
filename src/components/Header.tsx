"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FREE_CLASS_URL, NAV } from "@/lib/content";

export function Header() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawer.current?.querySelector<HTMLElement>(".menu-btn")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
        return;
      }
      // keep Tab inside the open dialog
      if (e.key !== "Tab" || !drawer.current) return;
      const items = drawer.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // close first, then scroll, so no invisible layer is left over the page
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      document.body.style.overflow = "";
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
      btn.current?.focus({ preventScroll: true });
    });
  };

  return (
    <header className="site-header" id="top">
      <a href="#top" className="brand" aria-label="Embodied Flow, back to top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo.png" alt="Embodied Flow" width={500} height={89} fetchPriority="high" />
      </a>

      <nav className="main-nav" aria-label="Main">
        <ul>
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href}>{n.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <a className="btn btn-mauve header-cta" href={FREE_CLASS_URL} target="_blank" rel="noopener noreferrer">
        Try a free class
      </a>

      <button
        ref={btn}
        className="menu-btn"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="drawer"
        onClick={() => setOpen(true)}
      >
        <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
          <path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="drawer"
            ref={drawer}
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.25 }}
          >
            <div className="drawer-top">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo.png" alt="Embodied Flow" width={160} height={28} />
              <button
                className="menu-btn"
                aria-label="Close menu"
                onClick={() => {
                  setOpen(false);
                  btn.current?.focus();
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>
            <nav aria-label="Mobile">
              <ul>
                {NAV.map((n, i) => (
                  <motion.li
                    key={n.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i + 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a href={n.href} onClick={(e) => go(e, n.href)}>
                      {n.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <a
              className="btn btn-mauve"
              style={{ marginTop: "auto", alignSelf: "flex-start" }}
              href={FREE_CLASS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Try a free class
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
