import manifest from "@/lib/images.json";

type Entry = { w: number; h: number; widths: number[] };
const images = manifest as Record<string, Entry>;

type Props = {
  name: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  position?: string;
  className?: string;
};

/**
 * Responsive <img> over the pre-generated WebP widths in /public/images.
 * next.config sets images.unoptimized, so next/image would emit no srcset;
 * this keeps responsive delivery without the Vercel optimizer.
 */
export function Pic({ name, alt, sizes, priority, position, className }: Props) {
  const entry = images[name];
  if (!entry) throw new Error(`Unknown image ${name}`);
  const largest = entry.widths[entry.widths.length - 1];
  const srcSet = entry.widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/${name}-${largest}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={largest}
      height={Math.round((largest * entry.h) / entry.w)}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
