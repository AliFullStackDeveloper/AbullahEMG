import { Check, Languages, PenTool, Sparkles } from "lucide-react";
import type { Dictionary } from "@/data/portfolio";
import { toolkit } from "@/data/portfolio";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { FigmaMark } from "@/components/sections/hero";

export function Expertise({ dictionary: d }: { dictionary: Dictionary }) {
  return <section id="skills" className="section-padding expertise-section"><div className="container-shell expertise-grid">
    <Reveal className="expertise-copy"><SectionHeading eyebrow={d.expertise.eyebrow} title={d.expertise.title} description={d.expertise.description} align="start" />
      <h3 className="mb-4 mt-7 font-heading text-xl text-foreground">{d.expertise.core}</h3><div className="core-skills">{d.expertise.coreItems.map(item => <span key={item}><Check className="size-4 text-[#5b9639]" />{item}</span>)}</div>
      <div className="language-skills"><Languages className="size-5 text-primary" /><span className="font-medium text-foreground">{d.expertise.languageTitle}</span>{d.expertise.languages.map(language => <span key={language}>{language}</span>)}</div>
    </Reveal>
    <Reveal delay={120} className="toolkit-visual"><div className="toolkit-decoration" aria-hidden="true" /><div className="toolkit-card"><div className="flex items-center justify-between"><span className="toolkit-heading"><PenTool className="size-4" />{d.ui.tools}</span><Sparkles className="size-5 text-primary" /></div><div className="toolkit-tools">{toolkit.map(tool => <div key={tool.name} className="toolkit-row"><span className={`tool-icon ${tool.color}`}>{tool.color === "figma" ? <FigmaMark /> : tool.short}</span><span>{tool.name}</span><span className={`tool-line ${tool.color}`} /></div>)}</div><p className="toolkit-caption"><span />{d.expertise.toolsCaption}</p></div><span className="toolkit-star" aria-hidden="true">✳</span></Reveal>
  </div></section>;
}
