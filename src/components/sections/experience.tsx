import { ArrowUpRight, BriefcaseBusiness, GraduationCap, MapPin } from "lucide-react";
import type { Dictionary } from "@/data/portfolio";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function Experience({ dictionary: d }: { dictionary: Dictionary }) {
  return <section id="experience" className="section-padding experience-section"><div className="container-shell"><Reveal><SectionHeading eyebrow={d.experience.eyebrow} title={d.experience.title} description={d.experience.description} /></Reveal>
    <div className="timeline">{d.experience.items.map((item, index) => <Reveal key={item.company} className="timeline-item"><div className="timeline-date"><span>{item.period}</span>{index === 0 && <span className="current-badge"><span />{d.experience.present}</span>}</div><div className="timeline-marker"><BriefcaseBusiness className="size-5" /></div><div className="timeline-content"><h3>{item.role}</h3><div className="timeline-company">{item.company}<span className="timeline-location"><MapPin className="size-3.5" />{d.country}</span></div><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></div></Reveal>)}</div>
    <Reveal className="education-card"><div className="education-icon"><GraduationCap strokeWidth={1.4} /></div><div className="education-copy"><p className="eyebrow">{d.education.eyebrow}</p><h3>{d.education.degree}</h3><p className="education-university">{d.education.university}<span> · {d.education.country}</span></p><p className="education-description">{d.education.description}</p></div><span className="education-period">{d.education.period}<ArrowUpRight className="size-5 rtl:-scale-x-100" /></span></Reveal>
  </div></section>;
}
