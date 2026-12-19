import Image, { type StaticImageData } from "next/image";

export function PhotoCard({ photo, title, text }: { photo: StaticImageData; title: string; text?: string }) {
  return (
    <div className="card flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3]">
        <Image src={photo} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="p-6">
        <h3>{title}</h3>
        {text && <p className="mt-2 text-base">{text}</p>}
      </div>
    </div>
  );
}
