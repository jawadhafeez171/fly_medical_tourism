"use client";

import { useTranslations } from "next-intl";
import { Dialog } from "radix-ui";
import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "@/i18n/navigation";
import { Icon, iconForService, type IconName } from "./Icon";
import { Logo } from "./Logo";

export type MenuItem = { label: string; href: string; icon: IconName; current: boolean };
export type MenuService = { slug: string; name: string };

const WIDE = "(min-width: 64rem)";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export function MobileMenu({ items, services }: { items: MenuItem[]; services: MenuService[] }) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // The desktop navigation takes over on wide screens, so the menu must not stay open.
  useEffect(() => {
    const wide = window.matchMedia(WIDE);
    const onChange = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={(next) => setOpen(next && !window.matchMedia(WIDE).matches)}>
      <Dialog.Trigger aria-label={t("open")} className="menu-button lg:hidden">
        <span className="w-5" />
        <span className="w-3.5" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content aria-describedby={undefined} className="menu-panel fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-ivory lg:hidden">
          <Dialog.Title className="sr-only">{t("label")}</Dialog.Title>
          <div className="flex min-h-full flex-col">
            <div className="shell flex h-20 shrink-0 items-center justify-between">
              <Link href="/" onClick={close} aria-label={t("home")}>
                <Logo />
              </Link>
              <Dialog.Close aria-label={t("close")} className="menu-button menu-button-close">
                <span className="w-5" />
                <span className="w-5" />
              </Dialog.Close>
            </div>

            <nav aria-label={t("label")} className="shell pt-4">
              <ul>
                {items.map((item, i) => (
                  <li key={item.href} style={order(i)} className="menu-rise border-b border-line">
                    <Link href={item.href} onClick={close} aria-current={item.current ? "page" : undefined} className="group flex items-center gap-5 py-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-glacier text-teal transition-colors group-active:bg-teal group-active:text-white group-aria-[current=page]:bg-teal group-aria-[current=page]:text-white">
                        <Icon name={item.icon} className="size-6" />
                      </span>
                      <span className="card-title">{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div style={order(items.length)} className="menu-rise shell py-7">
              <p className="flourish text-navy">{t("popular")}</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/treatments/${s.slug}`} onClick={close} className="flex min-h-11 items-center gap-3 text-[0.9375rem] font-semibold leading-tight text-navy">
                      <Icon name={iconForService(s.slug)} className="size-6 text-teal" />
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div style={order(items.length + 1)} className="menu-rise shell mt-auto pb-6">
              <div className="rounded-card bg-mint p-6">
                <p className="card-title">{t("help")}</p>
                <Link href="/enquiry" onClick={close} className="btn btn-primary mt-5 w-full">{t("enquire")}</Link>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
