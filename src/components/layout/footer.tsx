import { ArrowUp, Heart } from "lucide-react";
import type { Dictionary } from "@/data/portfolio";

export function Footer({ dictionary: d }: { dictionary: Dictionary }) {
  return <footer className="site-footer"><div className="container-shell flex flex-wrap items-center justify-between gap-5">
    <p className="flex flex-wrap items-center gap-1.5">© {new Date().getFullYear()} <span className="text-foreground">{d.name}.</span> {d.ui.rights}</p>
    <div className="flex items-center gap-6"><span className="footer-love" aria-hidden="true"><Heart className="size-4 text-primary" /> {d.shortName}<span className="text-primary">.</span></span><a href="#home" className="back-top">{d.ui.backTop}<ArrowUp className="size-4" /></a></div>
  </div></footer>;
}
