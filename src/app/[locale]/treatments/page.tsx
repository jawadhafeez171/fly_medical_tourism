import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Icon, iconForService } from "@/components/Icon";
import { services } from "@/content/services";
import { Link } from "@/i18n/navigation";
import consultation from "../../../../public/photos/from-screens/consultation.webp";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale: (await params).locale, namespace: "treatments" });
  return { title: t("title"), description: t("intro") };
}

export default async function TreatmentsPage({ params }: Props) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("treatments");
  return (
    <div className="shell section">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h1>{t("title")}</h1>
          <p className="mt-5 max-w-md">{t("intro")}</p>
        </div>
        <Image src={consultation} alt="" priority placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="rounded-card" />
      </div>
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-24 lg:gap-6 lg:grid-cols-3">
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={`/treatments/${s.slug}`} className="card block h-full p-6 transition-colors hover:border-teal focus-visible:rounded-card lg:p-8">
              <Icon name={iconForService(s.slug)} className="size-10 text-teal" />
              <h2 className="card-title mt-5">{s.name}</h2>
              <p className="mt-3 text-base">{s.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
