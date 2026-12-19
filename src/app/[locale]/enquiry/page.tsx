import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { EnquiryForm } from "@/components/EnquiryForm";
import { getService, services } from "@/content/services";
import { whatsappUrl } from "@/lib/site";
import planning from "../../../../public/photos/from-screens/planning-together.webp";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale: (await params).locale, namespace: "enquiry" });
  return { title: t("title"), description: t("intro") };
}

export default async function EnquiryPage({ params, searchParams }: Props) {
  setRequestLocale((await params).locale);
  const query = await searchParams;
  const t = await getTranslations("enquiry");
  const footer = await getTranslations("footer");
  const service = typeof query.service === "string" ? getService(query.service) : undefined;
  const interest = service?.area ?? (query.interest === "wellness" ? "wellness" : "medical");

  return (
    <div className="shell grid gap-12 py-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20 lg:py-20">
      <div>
        <h1>{t("title")}</h1>
        <p className="mt-5 max-w-md">{t("intro")}</p>
        <Image src={planning} alt="" placeholder="blur" sizes="28rem" className="mt-8 hidden aspect-[4/3] w-full max-w-md rounded-card object-cover lg:block" />
        <p className="mt-8 max-w-md border-l-2 border-antique pl-5 text-base">{t("emergency")}</p>
        {whatsappUrl && <a href={whatsappUrl} className="btn btn-outline mt-8">{footer("whatsapp")}</a>}
      </div>
      <div className="card self-start p-5 sm:p-10">
        <EnquiryForm
          services={services.map(({ slug, name, area }) => ({ slug, name, area }))}
          initial={{ interest, service: service?.slug ?? "" }}
        />
      </div>
    </div>
  );
}
