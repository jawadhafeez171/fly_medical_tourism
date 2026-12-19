import { getTranslations } from "next-intl/server";
import { mainServices } from "@/content/services";
import { Link } from "@/i18n/navigation";
import { whatsappUrl } from "@/lib/site";
import { Logo } from "./Logo";

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  return (
    <footer className="on-dark bg-navy py-14 text-base lg:py-20">
      <div className="shell grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo full light />
          <p className="mt-7">{t("text")}</p>
          <p className="caption mt-3 max-w-sm">{t("photos")}</p>
        </div>
        <ul className="space-y-3">
          {mainServices.map((s) => (
            <li key={s.slug}><Link href={`/treatments/${s.slug}`} className="underline-offset-4 hover:underline">{s.name}</Link></li>
          ))}
        </ul>
        <ul className="space-y-3">
          <li><Link href="/treatments" className="underline-offset-4 hover:underline">{nav("treatments")}</Link></li>
          <li><Link href="/wellness" className="underline-offset-4 hover:underline">{nav("wellness")}</Link></li>
          <li><Link href="/our-process" className="underline-offset-4 hover:underline">{nav("process")}</Link></li>
          <li><Link href="/enquiry" className="underline-offset-4 hover:underline">{nav("enquire")}</Link></li>
          {whatsappUrl && <li><a href={whatsappUrl} className="underline-offset-4 hover:underline">{t("whatsapp")}</a></li>}
        </ul>
      </div>
    </footer>
  );
}
