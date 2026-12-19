import Image, { type StaticImageData } from "next/image";
import { Link } from "@/i18n/navigation";
import { Icon } from "./Icon";

const looks = {
  medical: "bg-glacier",
  dental: "bg-mint",
  wellness: "wellness bg-sand",
};

/** Doorway to one side of the business, tinted with that side's palette. */
export function Gateway({ href, title, text, look, photo }: { href: string; title: string; text: string; look: keyof typeof looks; photo?: StaticImageData }) {
  return (
    <Link href={href} className={`group flex h-full flex-col overflow-hidden rounded-card focus-visible:rounded-card ${looks[look]}`}>
      <span className="relative block h-52 overflow-hidden sm:h-60 lg:h-72">
        {photo ? (
          <Image src={photo} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        ) : (
          <span className="grid h-full place-items-center border-b border-teal/15"><Icon name="tooth" className="size-32 text-teal lg:size-40" /></span>
        )}
      </span>
      <span className="flex flex-1 items-end justify-between gap-5 p-6 lg:p-8">
        <span className="self-start">
          <span className="card-title block">{title}</span>
          <span className="mt-2 block text-base">{text}</span>
        </span>
        <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full border border-(--heading) text-(--heading) transition-colors group-hover:bg-(--heading) group-hover:text-white">
          <svg viewBox="0 0 24 24" className="icon size-5 fill-none stroke-current stroke-[1.5]">
            <path d="M4 12h16m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
    </Link>
  );
}
