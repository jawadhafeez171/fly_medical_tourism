import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CurvedPhoto } from "@/components/CurvedPhoto";
import { Icon } from "@/components/Icon";
import { PhotoCard } from "@/components/PhotoCard";
import { Link } from "@/i18n/navigation";
import abhyanga from "../../../../public/photos/from-screens/abhyanga.webp";
import oils from "../../../../public/photos/from-screens/ayurveda-oils.webp";
import lodge from "../../../../public/photos/from-screens/himalayan-lodge.webp";
import panchakarma from "../../../../public/photos/from-screens/panchakarma.webp";
import shirodhara from "../../../../public/photos/from-screens/shirodhara.webp";
import yogaDeck from "../../../../public/photos/from-screens/yoga-deck.webp";
import kerala from "../../../../public/photos/kerala-backwaters-retreat.webp";
import meditation from "../../../../public/photos/mountain-meditation-retreat.webp";

type Props = { params: Promise<{ locale: string }> };

const experiencePhotos = [oils, yogaDeck, meditation, lodge];
const practicePhotos = [abhyanga, shirodhara, panchakarma];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale: (await params).locale, namespace: "wellness" });
  return { title: t("title"), description: t("intro") };
}

export default async function WellnessPage({ params }: Props) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("wellness");
  return (
    <div className="wellness bg-alabaster">
      <section className="on-dark relative bg-forest lg:min-h-[min(40rem,calc(100svh-5rem))]">
        <div className="shell py-12 lg:flex lg:min-h-[inherit] lg:flex-col lg:justify-center">
          <div className="lg:w-[42%]">
            <h1>{t("title")}</h1>
            <p className="flourish mt-5 text-sand">{t("intro")}</p>
            <Link href={{ pathname: "/enquiry", query: { interest: "wellness" } }} className="btn btn-light mt-8">{t("cta")}</Link>
          </div>
        </div>
        <CurvedPhoto photo={kerala} priority className="relative aspect-[4/3] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[54%]" imageClassName="object-[70%_50%]" />
      </section>

      <section className="shell section">
        <h2>{t("title2")}</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {(t.raw("items") as { title: string; text: string }[]).map((item, i) => (
            <li key={item.title}><PhotoCard photo={experiencePhotos[i] ?? lodge} title={item.title} text={item.text} /></li>
          ))}
        </ul>
      </section>

      <section className="section bg-sand">
        <div className="shell">
          <h2>{t("practicesTitle")}</h2>
          <p className="mt-4 max-w-3xl">{t("practicesText")}</p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-3 lg:gap-6">
            {(t.raw("practices") as string[]).map((name, i) => (
              <li key={name}><PhotoCard photo={practicePhotos[i] ?? abhyanga} title={name} /></li>
            ))}
          </ul>
          <div className="mt-12 flex gap-5 border-t border-sage pt-8 sm:gap-6">
            <Icon name="lotus" className="size-9 text-eucalyptus" />
            <p className="max-w-3xl">{t("safety")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
