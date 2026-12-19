import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Stage = { where: string; title: string; text: string };

const ICONS: IconName[] = ["tooth", "home", "calendar"];

function Stop({ stage, icon, last }: { stage: Stage; icon: IconName; last: boolean }) {
  return (
    <li className="relative flex gap-5 pb-8 last:pb-0 lg:block lg:flex-1 lg:pb-0 lg:pr-8 lg:last:pr-0">
      {!last && <span aria-hidden="true" className="absolute bottom-0 left-8 top-16 border-l-2 border-dashed border-gold lg:bottom-auto lg:left-16 lg:right-0 lg:top-8 lg:border-l-0 lg:border-t-2" />}
      <span className="grid size-16 shrink-0 place-items-center rounded-full bg-mint text-teal">
        <Icon name={icon} className="size-7" />
      </span>
      <div className="lg:mt-5">
        <p className="caption text-teal">{stage.where}</p>
        <h4 className="mt-1 text-lg font-bold leading-snug text-navy">{stage.title}</h4>
        <p className="mt-1 text-base">{stage.text}</p>
      </div>
    </li>
  );
}

/** Two example routes. The number of visits always depends on the patient's condition. */
export async function DentalTrips({ children }: { children?: ReactNode }) {
  const t = await getTranslations("dentalTrips");
  const routes = [
    { title: t("oneTitle"), text: t("oneText"), stages: [t.raw("single") as Stage] },
    { title: t("moreTitle"), text: t("moreText"), stages: t.raw("stages") as Stage[] },
  ];
  return (
    <section className="section">
      <div className="shell">
        <h2>{t("title")}</h2>
        <p className="mt-5 max-w-3xl">{t("intro")}</p>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_2.1fr]">
          {routes.map((route) => (
            <div key={route.title} className="card p-6 lg:p-10">
              <h3>{route.title}</h3>
              <p className="mt-2 max-w-xl lg:min-h-24">{route.text}</p>
              <ol className="mt-8 lg:flex">
                {route.stages.map((stage, i) => (
                  <Stop key={stage.title} stage={stage} icon={ICONS[i] ?? "calendar"} last={i === route.stages.length - 1} />
                ))}
              </ol>
            </div>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-xl text-base">{t("note")}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
