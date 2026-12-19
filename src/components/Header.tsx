"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "./Logo";
import { MobileMenu, type MenuService } from "./MobileMenu";

const links = [
  { key: "treatments", href: "/treatments", icon: "stethoscope" },
  { key: "dental", href: "/treatments/dental-care", icon: "tooth" },
  { key: "wellness", href: "/wellness", icon: "lotus" },
  { key: "process", href: "/our-process", icon: "plane" },
] as const;

export function Header({ services }: { services: MenuService[] }) {
  const t = useTranslations("nav");
  const pathname = usePathname();

  const isCurrent = (href: string) =>
    pathname === href ||
    (href === "/treatments" && pathname.startsWith("/treatments/") && pathname !== "/treatments/dental-care");

  const items = links.map(({ key, href, icon }) => ({ label: t(key), href, icon, current: isCurrent(href) }));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="shell flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label={t("home")}>
          <Logo priority />
        </Link>
        <nav aria-label={t("label")} className="hidden shrink-0 items-center gap-5 whitespace-nowrap lg:flex xl:gap-8">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              className="border-b-2 border-transparent py-2 text-base font-semibold text-navy transition-colors hover:text-teal aria-[current=page]:border-gold"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/enquiry" className="btn btn-primary">{t("enquire")}</Link>
        </nav>
        <MobileMenu items={items} services={services} />
      </div>
    </header>
  );
}
