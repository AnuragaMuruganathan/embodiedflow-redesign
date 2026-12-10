"use client";

import { useEffect, useRef, useState } from "react";
import { Pic } from "./Pic";
import { Arrow, Title } from "./bits";
import { EMAIL, INSTAGRAM } from "@/lib/content";

export function Contact() {
  const [sent, setSent] = useState(false);
  const message = useRef<HTMLTextAreaElement>(null);

  // "Enquire" / "Reserve" buttons carry what the visitor picked into the message
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-enquire]");
      if (!el || !message.current) return;
      message.current.value = `Hello, I would like to know more about ${el.dataset.enquire}.`;
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // No backend: compose the message in the visitor's mail app.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `Enquiry from ${f.get("name")}`;
    const body = `${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section className="frame contact" id="contact" aria-labelledby="contact-title">
      <div className="cell" data-clip>
        <Pic
          name="ubud"
          alt="Student kneeling before the altar in the Ubud shala"
          sizes="(min-width: 1024px) max(45vw, 125vh), 100vw"
          position="50% 45%"
        />
      </div>

      <div className="co-main">
        <Title text="Connect with us" id="contact-title" />
        <p className="lead" data-fade>
          Questions about a training, the venue, or whether it is right for you? We will come back to you personally.
        </p>

        <dl className="co-info" data-fade>
          <div>
            <dt>Visit</dt>
            <dd>Jl. Sukma Kesuma, Peliatan, Ubud, Bali 80571</dd>
          </div>
          <div>
            <dt>Write</dt>
            <dd>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </dd>
          </div>
          <div>
            <dt>Follow</dt>
            <dd>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                @embodiedflow
              </a>
            </dd>
          </div>
        </dl>

        <form className="form" onSubmit={onSubmit} data-fade>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" spellCheck={false} required />
          </div>
          <div className="field full">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" ref={message} required />
          </div>
          <div className="form-foot">
            <button className="btn btn-ink" type="submit">
              Send message <Arrow />
            </button>
            <p className="small" role="status">
              {sent ? "Your email app should now be open with your message." : null}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
