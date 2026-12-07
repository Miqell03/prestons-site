import { shopImg, srcSet } from "@/lib/format";

/** A product photo shown whole (never cropped), on white. */
export function ProductImage({ src, alt, sizes, priority, className = "" }: { src?: string; alt: string; sizes: string; priority?: boolean; className?: string }) {
  if (!src) return <div className={`grid place-items-center bg-white text-sm text-muted ${className}`}>Photo coming soon</div>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={shopImg(src, 800)}
      srcSet={srcSet(src)}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={`h-full w-full bg-white object-contain ${className}`}
    />
  );
}

/** Honest placeholder for photos Preston's will send (label says what goes there). */
export function PhotoPlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`relative flex items-end overflow-hidden bg-cream p-4 ${className}`} role="img" aria-label={`Photo coming: ${label}`}>
      <div aria-hidden className="stripes-thin absolute inset-x-0 top-0 h-2 opacity-70" />
      <span className="rounded-full bg-ivory/90 px-3 py-1.5 text-sm font-bold text-muted">Photo coming: {label}</span>
    </div>
  );
}
