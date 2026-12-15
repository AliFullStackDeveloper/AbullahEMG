import Image from "next/image";
import { ArrowUpRight, Mail, Mouse, Phone, PenTool } from "lucide-react";
import type { Dictionary } from "@/data/portfolio";
import { profile } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

export function FigmaMark() {
  return <svg width="24" height="36" viewBox="0 0 24 36" fill="none" aria-hidden="true"><path d="M6 36a6 6 0 0 0 6-6v-6H6a6 6 0 0 0 0 12Z" fill="#0acf83" /><path d="M0 18a6 6 0 0 1 6-6h6v12H6a6 6 0 0 1-6-6Z" fill="#a259ff" /><path d="M0 6a6 6 0 0 1 6-6h6v12H6a6 6 0 0 1-6-6Z" fill="#f24e1e" /><path d="M12 0h6a6 6 0 0 1 0 12h-6V0Z" fill="#ff7262" /><circle cx="18" cy="18" r="6" fill="#1abcfe" /></svg>;
}

export function Hero({ dictionary: d }: { dictionary: Dictionary }) {
  return <section id="home" className="hero-section">
    <div className="hero-background" aria-hidden="true" />
    <div className="container-shell hero-grid">
      <div className="hero-copy">
        <p className="hero-hello">{d.hero.hello}</p>
        <h1 aria-label={d.name}>{d.hero.firstName} <span>{d.hero.lastName}</span></h1>
        <p className="hero-role">{d.hero.prefix} <span className="hero-role-title">{d.hero.role}</span> {d.hero.based} <span className="hero-role-location">{d.country}</span></p>
        <p className="hero-description">{d.hero.description}</p>
        <div className="hero-actions">
          <Button asChild size="lg"><a href="#about">{d.hero.cta}<ArrowUpRight className="rtl:-scale-x-100" /></a></Button>
          <div className="hero-socials">
            <a href={`mailto:${profile.email}`} aria-label={d.ui.email}><Mail /></a>
            <a href={`tel:${profile.phoneHref}`} aria-label={d.ui.phone}><Phone /></a>
            <a href="#portfolio" aria-label={d.nav.portfolio}><PenTool /></a>
          </div>
        </div>
        <p className="hero-availability"><span />{d.hero.availability}</p>
      </div>
      <div className="hero-portrait">
        <Image src="/images/profile.png" alt={d.name} width={700} height={756} sizes="(max-width: 767px) 280px, (max-width: 959px) 350px, (min-width: 1600px) 510px, 470px" priority className="portrait-image" />
        <div className="floating-tool tool-ai" aria-label="Adobe Illustrator">Ai</div>
        <div className="floating-tool tool-ps" aria-label="Adobe Photoshop">Ps</div>
        <div className="floating-tool tool-figma" aria-label="Figma"><FigmaMark /></div>
        <span className="portrait-spark spark-one" aria-hidden="true">✦</span>
      </div>
    </div>
    <a className="hero-scroll" href="#process" aria-label={d.hero.scroll}><Mouse className="size-8" strokeWidth={1.5} /></a>
  </section>;
}
