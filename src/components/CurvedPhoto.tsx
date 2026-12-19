import Image, { type StaticImageData } from "next/image";
import { useId, type CSSProperties } from "react";

const EDGE = "M0.14 0C0.03 0.26 -0.05 0.66 0.15 1";

/**
 * The site's signature: on wide screens a photo's left edge follows the curve of
 * the logo's swoosh, traced in champagne gold. On phones it is a plain photo.
 * The parent sets the size and position.
 */
export function CurvedPhoto({ photo, className = "", imageClassName = "", priority = false }: { photo: StaticImageData; className?: string; imageClassName?: string; priority?: boolean }) {
  const id = useId();
  return (
    <div className={`overflow-hidden lg:overflow-visible ${className}`}>
      <div style={{ "--curve": `url(#${id})` } as CSSProperties} className="relative size-full lg:[clip-path:var(--curve)]">
        <Image src={photo} alt="" fill priority={priority} placeholder="blur" sizes="(min-width: 1024px) 56vw, 100vw" className={`object-cover ${imageClassName}`} />
      </div>
      <svg viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none absolute inset-y-0 -left-3 hidden h-full w-full overflow-visible lg:block ${priority ? "curve-draw" : ""}`}>
        <defs>
          <clipPath id={id} clipPathUnits="objectBoundingBox"><path d={`${EDGE}H1V0Z`} /></clipPath>
        </defs>
        <path d={EDGE} fill="none" stroke="var(--color-gold)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
