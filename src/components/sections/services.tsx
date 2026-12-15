import { Clapperboard, Layers3, MonitorSmartphone, PenTool } from "lucide-react";
import type { Dictionary } from "@/data/portfolio";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const icons = [MonitorSmartphone, Layers3, PenTool, Clapperboard];
export function Services({ dictionary: d }: { dictionary: Dictionary }) {
  return <section id="services" className="section-padding services-section"><div className="container-shell"><Reveal><SectionHeading eyebrow={d.services.eyebrow} title={d.services.title} description={d.services.description} /></Reveal><div className="services-grid">
    {d.services.items.map((service, index) => { const Icon = icons[index]; return <Reveal key={service.title} delay={index % 2 * 90} className="service-card"><div className={`service-icon service-icon-${index}`}><Icon strokeWidth={1.25} /></div><div><h3>{service.title}</h3><p className="service-subtitle">{service.subtitle}</p><p className="service-description">{service.description}</p></div></Reveal>; })}
  </div></div></section>;
}
