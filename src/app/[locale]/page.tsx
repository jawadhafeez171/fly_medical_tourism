import { getTranslations, setRequestLocale } from "next-intl/server";
import { CurvedPhoto } from "@/components/CurvedPhoto";
import { DentalTrips } from "@/components/DentalTrips";
import { FlightPath } from "@/components/FlightPath";
import { Gateway } from "@/components/Gateway";
import { Icon, iconForService, type IconName } from "@/components/Icon";
import { ServiceIndex } from "@/components/ServiceIndex";
import { mainServices, otherServices } from "@/content/services";
import { Link } from "@/i18n/navigation";
import hospital from "../../../public/photos/bengaluru-hospital-entrance.webp";
import consultation from "../../../public/photos/homepage-patient-consultation.webp";
import kerala from "../../../public/photos/kerala-backwaters-retreat.webp";

type Item = { title: string; text: string };

const checkIcons: IconName[] = ["award", "stethoscope", "file", "home"];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("home");
  const nav = await getTranslations("nav");
  const brand = await getTranslations("brand");
  const journey = await getTranslations("journey");

  return (
    <>
      <section className="relative lg:min-h-[min(42rem,calc(100svh-5rem))]">
        <div className="shell pb-10 pt-12 lg:flex lg:min-h-[inherit] lg:flex-col lg:justify-center lg:py-16">
          <div className="lg:w-[46%]">
            <h1 className="hero-title max-w-[8.5em]">{t("title")}</h1>
            <p className="flourish mt-6 text-teal">{brand("tagline")}</p>
            <p className="mt-3 max-w-sm">{t("intro")}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/enquiry" className="btn btn-primary">{nav("enquire")}</Link>
              <a href="#services" className="btn btn-outline">{t("browse")}</a>
            </div>
          </div>
        </div>
        <CurvedPhoto photo={consultation} priority className="relative aspect-[4/3] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[49%] xl:w-[52%]" imageClassName="object-[88%_30%]" />
      </section>

      <div className="shell section grid gap-5 lg:grid-cols-[1.35fr_1fr_1.35fr] lg:gap-6">
        <Gateway href="/treatments" look="medical" title={t("gateMedical")} text={t("gateMedicalText")} photo={hospital} />
        <Gateway href="/treatments/dental-care" look="dental" title={t("gateDental")} text={t("gateDentalText")} />
        <Gateway href="/wellness" look="wellness" title={t("gateWellness")} text={t("gateWellnessText")} photo={kerala} />
      </div>

      <section id="services" className="section scroll-mt-20 bg-white">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2>{t("servicesTitle")}</h2>
            <p className="mt-4 max-w-xs">{t("servicesIntro")}</p>
          </div>
          <div>
            <ServiceIndex services={mainServices} />
            <h3 className="mt-12">{t("more")}</h3>
            <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
              {otherServices.map((s) => (
                <li key={s.slug} className="border-b border-line">
                  <Link href={`/treatments/${s.slug}`} className="flex items-center gap-4 py-4 text-base font-semibold text-navy transition-colors hover:text-teal">
                    <Icon name={iconForService(s.slug)} className="size-7 text-teal" />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="bg-mint">
        <DentalTrips>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link href="/treatments/dental-care#surgery" className="text-link text-teal-deep">{t("dentalSurgery")}</Link>
            <Link href="/treatments/dental-care" className="btn btn-outline">{t("dentalCta")}</Link>
          </div>
        </DentalTrips>
      </div>

      <section className="section overflow-hidden">
        <div className="shell">
          <h2 className="max-w-2xl">{journey("title")}</h2>
          <FlightPath steps={journey.raw("steps") as Item[]} />
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2>{t("checkTitle")}</h2>
            <p className="mt-4">{t("checkIntro")}</p>
          </div>
          <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {(t.raw("checks") as Item[]).map((check, i) => (
              <div key={check.title} className="border-t border-gold pt-6">
                <dt className="card-title">
                  <Icon name={checkIcons[i] ?? "file"} className="mb-4 size-8 text-teal" />
                  {check.title}
                </dt>
                <dd className="mt-2 text-base">{check.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-dark relative bg-forest lg:min-h-[38rem]">
        <CurvedPhoto photo={kerala} className="relative aspect-[4/3] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[56%]" imageClassName="object-[70%_50%]" />
        <div className="shell section lg:flex lg:min-h-[inherit] lg:flex-col lg:justify-center">
          <div className="lg:w-[38%]">
            <h2>{t("wellnessTitle")}</h2>
            <p className="mt-5">{t("wellnessText")}</p>
            <Link href="/wellness" className="btn btn-light mt-8">{t("wellnessCta")}</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell flex flex-wrap items-center justify-between gap-8">
          <h2 className="max-w-xl">{nav("help")}</h2>
          <Link href="/enquiry" className="btn btn-primary">{nav("enquire")}</Link>
        </div>
      </section>
    </>
  );
}
