import { getTranslations } from "next-intl/server";
import { dentalSurgeries } from "@/content/dental-surgeries";

export async function DentalSurgeries() {
  const t = await getTranslations("dentalSurgeries");
  return (
    <section id="surgery" className="scroll-mt-20 section bg-mint">
      <div className="shell">
        <h2>{t("title")}</h2>
        <p className="mt-5 max-w-2xl">{t("intro")}</p>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {dentalSurgeries.map((group) => (
            <div key={group.name} className="card flex flex-col p-6 lg:p-10">
              <h3>{group.name}</h3>
              <dl className="mt-4 divide-y divide-line">
                {group.surgeries.map((surgery) => (
                  <div key={surgery.name} className="py-4">
                    <dt className="font-bold text-navy">{surgery.name}</dt>
                    <dd className="mt-1 text-base">{surgery.detail}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-auto rounded-2xl bg-glacier p-5 text-base"><strong>{t("travel")}</strong> {group.travel}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-3xl border-l-2 border-antique pl-5">
          <strong>{t("safetyTitle")}</strong> {t("safety")}
        </p>
      </div>
    </section>
  );
}
