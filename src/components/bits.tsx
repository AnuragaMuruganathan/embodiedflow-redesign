import type { ElementType } from "react";

/** The coiled kundalini line from the Embodied Flow logo, redrawn as a stroke. */
export function Coil({ className = "coil" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 88" fill="none" aria-hidden="true">
      <path
        d="M20 0v30c0 3-6 3-6 7s12 3 12 7-12 3-12 7 12 3 12 7c0 4-13 3-13 12 0 8 15 8 15 0 0-6-9-6-9 0 0 3 4 3 4 1M8 80l24-8"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Arrow({ dir = "right" }: { dir?: "right" | "left" }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      style={dir === "left" ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Heading whose words rise inside their own line box (see .kt in globals.css). */
export function Title({
  as: Tag = "h2",
  text,
  className = "h2",
  id,
}: {
  as?: ElementType;
  text: string;
  className?: string;
  id?: string;
}) {
  const words = text.split(" ");
  return (
    <Tag className={`kt ${className}`} data-title id={id}>
      {/* real text for screen readers and translators; the split words are visual only */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span className="w" key={i}>
            <span>{w}</span>
            {i < words.length - 1 ? "\u00a0" : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
