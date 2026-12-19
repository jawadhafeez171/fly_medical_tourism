import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DentalSurgeries } from "@/components/DentalSurgeries";
import { DentalTrips } from "@/components/DentalTrips";
import { Icon, iconForService } from "@/components/Icon";
import { publishedDoctorsFor } from "@/content/doctors";
import { getService, services } from "@/content/services";
import { Link } from "@/i18n/navigation";
import consultation from "../../../../../public/photos/from-screens/consultation.webp";
import heart from "../../../../../public/photos/from-screens/heart-consultation.webp";
import room from "../../../../../public/photos/from-screens/hospital-room.webp";
import reception from "../../../../../public/photos/from-screens/patient-services.webp";

type Props = { params: Promise<{ locale: string; slug: string }> };

const photos: Record<string, StaticImageData | undefined> = {
  "orthopaedics-and-spine": consultation,
  "urology-and-kidney": reception,
  "heart-care": heart,
  "cancer-care": consultation,
  "general-and-keyhole-surgery": room,
};

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? { title: `${service.name} in India`, description: service.summary } : {};
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const service = getService(slug);
  if (!service) notFound();
  const t = await getTranslations("treatments");
  const doctors = publishedDoctorsFor(slug);
  const photo = photos[slug];
  const ask = (
    <Link href={{ pathname: "/enquiry", query: { service: slug } }} className="btn btn-primary">{t("cta")}</Link>
  );

  return (
    <>
      <section className="shell grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
        <div>
          <Link href="/treatments" className="text-link text-base">{t("all")}</Link>
          <h1 className="mt-6">{service.name}</h1>
          <p className="mt-5 max-w-lg">{service.summary}</p>
          <div className="mt-8">{ask}</div>
        </div>
        <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-card bg-glacier text-teal">
          {photo ? (
            <Image src={photo} alt="" fill priority placeholder="blur" sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          ) : (
            <Icon name={iconForService(slug)} className="size-2/5" />
          )}
        </div>
      </section>

      {service.area === "dental" && <DentalSurgeries />}

      <section className="section bg-white">
        <div className="shell">
          <h2>{t("list")}</h2>
          <dl className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {service.treatments.map((item) => (
              <div key={item.name} className="border-t border-gold pt-5">
                <dt className="card-title">{item.name}</dt>
                <dd className="mt-2 text-base">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell section grid gap-5 lg:grid-cols-2 lg:gap-6">
        {([["planning", service.planning, "plane"], ["questions", service.questions, "file"]] as const).map(([key, lines, icon]) => (
          <div key={key} className={`rounded-card p-6 sm:p-8 lg:p-12 ${key === "planning" ? "on-dark bg-navy" : "bg-glacier"}`}>
            <Icon name={icon} className={`size-9 ${key === "planning" ? "text-gold" : "text-teal"}`} />
            <h2 className="mt-5">{t(key)}</h2>
            <ul className="mt-6 space-y-4">
              {lines.map((line) => (
                <li key={line} className="dash">{line}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {service.area === "dental" && <div className="bg-mint"><DentalTrips /></div>}

      {doctors.length > 0 && (
        <section className="shell section">
          <h2>{t("doctors")}</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((d) => (
              <li key={d.registration ?? d.name} className="card p-6">
                <h3>{d.name}</h3>
                <p className="mt-1">{d.speciality}</p>
                {d.hospital && <p className="text-base">{[d.hospital, d.city].filter(Boolean).join(", ")}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="border-t border-line bg-white py-14">
        <div className="shell flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-xl">
            <p>{t("ctaText")}</p>
            <p className="caption mt-3">{t("note")}</p>
          </div>
          {ask}
        </div>
      </section>
    </>
  );
}
