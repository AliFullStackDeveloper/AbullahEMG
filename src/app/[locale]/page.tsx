import { notFound } from "next/navigation";
import { dictionaries } from "@/data/portfolio";
import { isLocale } from "@/lib/i18n";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About, Features } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { Expertise } from "@/components/sections/expertise";
import { Services } from "@/components/sections/services";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";

export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = dictionaries[locale];
  return <><a href="#main" className="skip-link">{dictionary.ui.skip}</a><Header locale={locale} dictionary={dictionary} /><main id="main"><Hero dictionary={dictionary} /><Features dictionary={dictionary} /><About dictionary={dictionary} /><Projects dictionary={dictionary} /><Expertise dictionary={dictionary} /><Services dictionary={dictionary} /><Experience dictionary={dictionary} /><Contact dictionary={dictionary} /></main><Footer dictionary={dictionary} /></>;
}
