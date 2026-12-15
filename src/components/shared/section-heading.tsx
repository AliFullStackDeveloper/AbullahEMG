import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, description, align = "center", className }: { eyebrow: string; title: string; description?: string; align?: "center" | "start"; className?: string }) {
  return <div className={cn("section-heading", align === "center" && "mx-auto text-center", className)}>
    <p className="eyebrow">{eyebrow}</p>
    <h2>{title}</h2>
    {description && <p className="section-description">{description}</p>}
  </div>;
}
