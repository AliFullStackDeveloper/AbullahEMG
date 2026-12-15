"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDownToLine, Globe2, Menu, X } from "lucide-react";
import type { Dictionary } from "@/data/portfolio";
import { profile } from "@/data/portfolio";
import type { Locale } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "@/lib/utils";

export function Header({ locale, dictionary: d }: { locale: Locale; dictionary: Dictionary }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: "-20% 0px -55% 0px" });
    Object.keys(d.nav).forEach(id => { const node = document.getElementById(id); if (node) observer.observe(node); });
    return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, [d.nav]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return <header className={cn("site-header", scrolled && "is-scrolled")}>
    <div className="container-shell header-inner">
      <Link href={`/${locale}#home`} className="brand" aria-label={d.name} onClick={() => setOpen(false)}>
        <span className="brand-mark" aria-hidden="true">a<span /></span><span>{d.shortName}<span className="text-primary">.</span></span>
      </Link>
      <nav className="desktop-nav" aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}>
        {Object.entries(d.nav).map(([id, label]) => <a key={id} href={`#${id}`} className={cn(active === id && "active")} aria-current={active === id ? "location" : undefined}>{label}</a>)}
      </nav>
      <div className="header-actions flex items-center">
        <ThemeToggle locale={locale} />
        <Link href={`/${locale === "en" ? "ar" : "en"}#home`} hrefLang={locale === "en" ? "ar" : "en"} lang={locale === "en" ? "ar" : "en"} className="language-switch" aria-label={locale === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"}><Globe2 className="size-4" /><span>{d.ui.switchLanguage}</span></Link>
        <Button asChild variant="outline" size="sm" className="header-cv"><a href={profile.resume} download><span>{d.ui.download}</span><ArrowDownToLine /></a></Button>
        <Button variant="ghost" size="icon" className="mobile-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? d.ui.close : d.ui.menu}>{open ? <X /> : <Menu />}</Button>
      </div>
    </div>
    {open && <nav id="mobile-navigation" className="mobile-nav" aria-label={locale === "ar" ? "قائمة التنقل" : "Mobile navigation"}>
      {Object.entries(d.nav).map(([id, label]) => <a key={id} href={`#${id}`} className={cn(active === id && "active")} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="text-primary" href={profile.resume} download>{d.ui.download}<ArrowDownToLine className="size-4" /></a>
    </nav>}
  </header>;
}
