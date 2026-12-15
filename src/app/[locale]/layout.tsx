import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionaries } from "@/data/portfolio";
import { isLocale, locales } from "@/lib/i18n";
import { ThemeScript } from "@/components/theme/theme-script";
import "@fontsource/jost/latin-400.css";
import "@fontsource/jost/latin-500.css";
import "@fontsource/jost/latin-600.css";
import "@fontsource/open-sans/latin-400.css";
import "@fontsource/open-sans/latin-600.css";
import "@fontsource/noto-sans-arabic/arabic-400.css";
import "@fontsource/noto-sans-arabic/arabic-500.css";
import "@fontsource/noto-sans-arabic/arabic-600.css";
import "../globals.css";

export const dynamicParams = false;
export function generateStaticParams() { return locales.map(locale => ({ locale })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = dictionaries[locale];
  return { title: `${d.name} | ${d.hero.role}`, description: d.about.summary, applicationName: "Abdullah Portfolio", authors: [{ name: d.name }], keywords: ["Abdullah Alwesabi", "Visual Communication Design", "UI/UX", "Graphic Design", "Motion Graphics", "Saudi Arabia", "عبدالله الوصابي"], alternates: { languages: { en: "/en", ar: "/ar" } }, openGraph: { title: `${d.name} | ${d.hero.role}`, description: d.hero.description, locale: locale === "ar" ? "ar_SA" : "en_US", type: "website" }, icons: { icon: "/favicon.svg" } };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning><head><ThemeScript /></head><body>{children}</body></html>;
}
