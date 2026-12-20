import type { Metadata } from "next";
import { Manrope, Montserrat, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { mainServices } from "@/content/services";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";
import "../globals.css";

const serif = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair" });
const logo = Montserrat({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-montserrat" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

/** Dental care already has its own menu link. */
const menuServices = mainServices
  .filter((s) => s.area !== "dental")
  .map(({ slug, name }) => ({ slug, name }));

type Params = Promise<{ locale: string }>;

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t("title"), template: "%s | FlyMedical Tourism" },
    description: t("description"),
    openGraph: { type: "website", siteName: "FlyMedical Tourism" },
    verification: { google: "HF5ahVaW_MWf8fRfUAbZbv-VnWM7dkoOi3gi2t8zmMo" },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  return (
    <html lang={locale} className={`${serif.variable} ${sans.variable} ${logo.variable}`} data-scroll-behavior="smooth">
      <body>
        <NextIntlClientProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-4">{t("skip")}</a>
          <Header services={menuServices} />
          <main id="main">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
