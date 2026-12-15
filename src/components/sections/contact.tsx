"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import type { Dictionary } from "@/data/portfolio";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact({ dictionary: d }: { dictionary: Dictionary }) {
  const [emailDraft, setEmailDraft] = useState("");
  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = `${form.get("message")}\n\n${d.contact.name}: ${form.get("name")}\n${d.contact.email}: ${form.get("email")}\n${d.ui.phone}: ${form.get("phone") || "—"}`;
    setEmailDraft(`mailto:${profile.email}?subject=${encodeURIComponent(String(form.get("subject")))}&body=${encodeURIComponent(body)}`);
  }
  return <>
    <section className="collaboration-section"><div className="container-shell"><Reveal className="collaboration-banner"><div><p className="eyebrow">{d.banner.eyebrow}</p><h2>{d.banner.title}</h2><p>{d.banner.description}</p></div><Button asChild size="lg" className="bg-white text-[#432a75] hover:bg-orange-50"><a href="#contact">{d.banner.cta}<ArrowUpRight className="rtl:-scale-x-100" /></a></Button><span className="banner-orbit" aria-hidden="true" /></Reveal></div></section>
    <section id="contact" className="section-padding contact-section"><div className="container-shell"><Reveal><SectionHeading eyebrow={d.contact.eyebrow} title={d.contact.title} description={d.contact.description} /></Reveal>
      <div className="contact-grid"><Reveal className="contact-info">
        <div className="contact-item"><span className="contact-icon contact-location"><MapPin strokeWidth={1.5} /></span><div><h3>{d.ui.location}</h3><p>{d.country}</p></div></div>
        <div className="contact-item"><span className="contact-icon contact-email"><Mail strokeWidth={1.5} /></span><div><h3>{d.ui.email}</h3><a dir="ltr" href={`mailto:${profile.email}`}>{profile.email}</a></div></div>
        <div className="contact-item"><span className="contact-icon contact-phone"><Phone strokeWidth={1.5} /></span><div><h3>{d.ui.phone}</h3><a dir="ltr" href={`tel:${profile.phoneHref}`}>{profile.phone}</a></div></div>
      </Reveal><Reveal delay={100}><form className="contact-form" onSubmit={prepareEmail} aria-label={d.contact.formTitle} onChange={() => { if (emailDraft) setEmailDraft(""); }}><div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label><span className="sr-only">{d.contact.name}</span><Input name="name" placeholder={d.contact.name} autoComplete="name" required maxLength={120} /></label>
        <label><span className="sr-only">{d.contact.email}</span><Input name="email" type="email" placeholder={d.contact.email} autoComplete="email" required maxLength={200} /></label>
        <label><span className="sr-only">{d.contact.phone}</span><Input name="phone" type="tel" placeholder={d.contact.phone} autoComplete="tel" maxLength={40} /></label>
        <label><span className="sr-only">{d.contact.subject}</span><Input name="subject" placeholder={d.contact.subject} required maxLength={200} /></label>
      </div><label className="mt-5 block"><span className="sr-only">{d.contact.message}</span><Textarea name="message" placeholder={d.contact.message} required maxLength={2500} /></label><Button type="submit" size="lg" className="mt-6">{d.contact.send}<Send className="rtl:-scale-x-100" /></Button><p className="form-note">{d.contact.note}</p>
      {emailDraft && <div className="email-draft" role="status"><p>{d.contact.prepared}</p><Button asChild size="sm"><a href={emailDraft}>{d.contact.emailAction}<ArrowUpRight /></a></Button></div>}
      </form></Reveal></div>
    </div></section>
  </>;
}
