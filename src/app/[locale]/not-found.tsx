import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <div className="shell py-24">
      <h1>{t("title")}</h1>
      <p className="mt-5">{t("text")}</p>
      <Link href="/treatments" className="btn btn-primary mt-8">{t("cta")}</Link>
    </div>
  );
}
