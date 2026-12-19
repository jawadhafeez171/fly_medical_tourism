import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FlightPath } from "@/components/FlightPath";
import { Link } from "@/i18n/navigation";
import arriving from "../../../../public/photos/from-screens/arriving.webp";
import followUp from "../../../../public/photos/from-screens/follow-up.webp";

const photos: Record<"bring" | "home", StaticImageData> = { bring: arriving, home: followUp };

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale: (await params).locale, namespace: "process" });
  return { title: t("title"), description: t("intro") };
}

export default async function ProcessPage({ params }: Props) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("process");
  const journey = await getTranslations("journey");
  const nav = await getTranslations("nav");
  return (
    <>
      <section className="shell overflow-x-clip section">
        <h1>{t("title")}</h1>
        <p className="mt-5 max-w-xl">{t("intro")}</p>
        <FlightPath steps={journey.raw("steps") as { title: string; text: string }[]} />
      </section>
      <section className="bg-white section">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-12">
          {(["bring", "home"] as const).map((key) => (
            <div key={key}>
              <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-card">
                <Image src={photos[key]} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-top" />
              </div>
              <h2>{t(`${key}Title`)}</h2>
              <ul className="mt-5 divide-y divide-line">
                {(t.raw(key) as string[]).map((line) => <li key={line} className="py-4">{line}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="shell mt-12"><Link href="/enquiry" className="btn btn-primary">{nav("enquire")}</Link></div>
      </section>
    </>
  );
}
