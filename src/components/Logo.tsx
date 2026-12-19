import Image from "next/image";
import { useTranslations } from "next-intl";
import symbolOnNavy from "../../public/brand/symbol-on-navy.png";
import symbol from "../../public/brand/symbol.png";

/**
 * The brand symbol with the wordmark set as live text in the original logo's style.
 * `light` is for navy backgrounds. Everything is sized in em, so the whole lockup scales from one font size.
 */
export function Logo({ full = false, light = false, priority = false }: { full?: boolean; light?: boolean; priority?: boolean }) {
  const brand = useTranslations("brand");
  return (
    <span translate="no" className={`inline-flex items-center gap-[0.35em] font-logo leading-none ${light ? "text-ivory" : "text-logo-blue"} ${full ? "text-[clamp(1.9rem,10vw,2.6rem)]" : "text-[1.4rem] lg:text-[1.55rem]"}`}>
      <Image src={light ? symbolOnNavy : symbol} alt="" priority={priority} sizes={full ? "112px" : "64px"} className="h-[2.5em] w-auto shrink-0" />
      <span className="flex flex-col">
        <span className="font-extrabold italic tracking-[-0.02em]">
          Fly<span className="text-logo-teal">Medical</span>
        </span>
        <span className="mt-[0.28em] flex items-center gap-[0.35em]">
          <span aria-hidden="true" className="h-px flex-1 bg-logo-teal" />
          <span className="-mr-[0.12em] text-[0.42em] font-semibold uppercase tracking-[0.3em]">Tourism</span>
          <span aria-hidden="true" className="h-px flex-1 bg-logo-teal" />
        </span>
        {full && <span className="mt-[0.8em] whitespace-nowrap text-[0.311em] font-medium italic">{brand("tagline")}</span>}
      </span>
    </span>
  );
}
