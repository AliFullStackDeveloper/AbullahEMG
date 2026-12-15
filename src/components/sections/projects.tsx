"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Palette } from "lucide-react";
import type { Category, Dictionary } from "@/data/portfolio";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

export function Projects({ dictionary: d }: { dictionary: Dictionary }) {
  const [category, setCategory] = useState<Category>("all");
  const filtered = d.projects.filter(project => category === "all" || project.category === category);
  return <section id="portfolio" className="section-padding portfolio-section"><div className="container-shell">
    <Reveal><SectionHeading eyebrow={d.work.eyebrow} title={d.work.title} description={d.work.description} /></Reveal>
    <div className="project-filters" aria-label={d.nav.portfolio}>
      {(Object.entries(d.work.categories) as [Category, string][]).map(([key, label]) => <button key={key} type="button" onClick={() => setCategory(key)} aria-pressed={category === key} className={cn("filter-button", category === key && "selected")}>{label}</button>)}
    </div>
    <div className="projects-grid" aria-live="polite">
      {filtered.map((project, index) => <Dialog key={project.id}><DialogTrigger asChild><button className={cn("project-card group", `project-${project.id}`)} aria-label={`${d.ui.viewProject}: ${project.title}`}>
        <Image src={project.image} alt={project.title} width={720} height={850} className="project-image" sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" />
        <span className="project-number" aria-hidden="true">0{index + 1}</span>
        <span className="project-label"><span><span className="project-discipline">{project.discipline}</span><span className="project-name">{project.title}</span></span><span className="project-arrow"><ArrowUpRight className="rtl:-scale-x-100" /></span></span>
      </button></DialogTrigger><DialogContent closeLabel={d.ui.close}>
        <div className="dialog-art"><Image src={project.image} alt={project.title} width={900} height={600} className="h-full w-full object-cover" /><span>{d.ui.previewLabel}</span></div>
        <div className="p-6 sm:p-9"><p className="eyebrow mb-2">{d.ui.projectDetails}</p><DialogTitle>{project.title}</DialogTitle><DialogDescription className="mt-3">{project.description}</DialogDescription>
          <dl className="my-6 grid grid-cols-2 gap-4 border-y border-border py-5"><div><dt className="text-sm text-muted-foreground">{d.ui.discipline}</dt><dd className="mt-1 text-sm font-medium text-foreground">{project.discipline}</dd></div><div><dt className="text-sm text-muted-foreground">{d.ui.date}</dt><dd className="mt-1 text-sm font-medium text-foreground">{project.date}</dd></div></dl>
          <ul className="space-y-3 text-muted-foreground">{project.details.map(detail => <li key={detail} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />{detail}</li>)}</ul>
          <p className="project-preview-note mt-7 rounded-lg bg-orange-50 p-4 text-xs leading-relaxed text-muted-foreground">{d.ui.previewNote}</p>
        </div>
      </DialogContent></Dialog>)}
    </div>
    <p className="preview-caption"><Palette className="size-3.5" />{d.ui.previewLabel}</p>
  </div></section>;
}
