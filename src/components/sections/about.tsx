import Image from "next/image";
import { ArrowUpRight, Brush, Target, Zap } from "lucide-react";
import type { Dictionary } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const icons = [Target, Brush, Zap];
export function Features({ dictionary: d }: { dictionary: Dictionary }) {
  return <section id="process" className="features-section"><div className="container-shell grid gap-12 md:grid-cols-3 md:gap-10">
    {d.features.map((feature, i) => { const Icon = icons[i]; return <Reveal key={feature.title} delay={i * 90} className="feature-item"><div className={`feature-icon feature-icon-${i}`}><Icon strokeWidth={1.4} /></div><h2>{feature.title}</h2><p>{feature.description}</p></Reveal>; })}
  </div></section>;
}

export function About({ dictionary: d }: { dictionary: Dictionary }) {
  return <section id="about" className="section-padding about-section"><div className="container-shell about-grid">
    <Reveal className="about-visual">
      <div className="about-canvas"><div className="canvas-circle" /><div className="canvas-orbit" /><span className="canvas-spark" aria-hidden="true">✳</span><Image src="/images/profile.png" alt={d.name} width={700} height={756} sizes="330px" className="about-image" /><div className="canvas-signature">Abdullah<span>.</span></div><p>{d.about.caption}</p></div>
      <div className="stat-card stat-brands"><strong>5</strong><span>{d.about.brands}</span></div>
      <div className="stat-card stat-projects"><strong>2</strong><span>{d.about.projects}</span></div>
      <span className="decor-stroke" aria-hidden="true" />
    </Reveal>
    <Reveal className="about-copy" delay={100}><SectionHeading eyebrow={d.about.eyebrow} title={d.about.title} description={d.about.summary} align="start" /><Button asChild size="lg"><a href="#contact">{d.about.cta}<ArrowUpRight className="rtl:-scale-x-100" /></a></Button></Reveal>
  </div></section>;
}
