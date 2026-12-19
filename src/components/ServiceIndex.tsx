"use client";

import { useTranslations } from "next-intl";
import { Accordion } from "radix-ui";
import type { Service } from "@/content/services";
import { Link } from "@/i18n/navigation";
import { Icon, iconForService } from "./Icon";

export function ServiceIndex({ services }: { services: Service[] }) {
  const t = useTranslations("home");
  return (
    <Accordion.Root type="single" collapsible defaultValue={services[0]?.slug} className="card px-5 sm:px-8">
      {services.map((service) => (
        <Accordion.Item key={service.slug} value={service.slug} className="border-b border-line last:border-b-0">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left lg:py-6 transition-colors hover:text-teal data-[state=open]:text-teal">
              <span className="flex items-center gap-4 sm:gap-5">
                <Icon name={iconForService(service.slug)} className="size-9 text-teal" />
                {service.name}
              </span>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="icon size-6 shrink-0 fill-none stroke-current stroke-[1.5] transition-transform duration-300 group-data-[state=open]:rotate-45">
                <path d="M12 4v16M4 12h16" strokeLinecap="round" />
              </svg>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="accordion-content">
            <div className="grid gap-6 pb-9 md:grid-cols-2 md:gap-10 md:pl-14">
              <div>
                <p>{service.summary}</p>
                <Link href={`/treatments/${service.slug}`} className="btn btn-primary mt-6">
                  {t("seeService", { service: service.name })}
                </Link>
              </div>
              <ul className="space-y-2.5">
                {service.treatments.map((treatment) => (
                  <li key={treatment.name} className="dash">{treatment.name}</li>
                ))}
              </ul>
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
