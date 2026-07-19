"use client";

import Image from "next/image";
import { ArrowUpRight, Camera, Mail, MapPin, MessageCircle } from "lucide-react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { useLanguage } from "@/components/language-provider";

export function ContactFooter() {
  const { copy } = useLanguage();
  const contact = copy.contact;

  const tiltCard = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === "touch") return;
    const surface = event.currentTarget.querySelector<HTMLElement>(".whatsapp-card-surface");
    if (!surface) return;

    const bounds = surface.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    surface.style.setProperty("--card-rotate-x", `${(-y * 6).toFixed(2)}deg`);
    surface.style.setProperty("--card-rotate-y", `${(x * 8).toFixed(2)}deg`);
    surface.style.setProperty("--card-light-x", `${((x + 0.5) * 100).toFixed(1)}%`);
    surface.style.setProperty("--card-light-y", `${((y + 0.5) * 100).toFixed(1)}%`);
  };

  const resetCard = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    const surface = event.currentTarget.querySelector<HTMLElement>(".whatsapp-card-surface");
    surface?.style.setProperty("--card-rotate-x", "0deg");
    surface?.style.setProperty("--card-rotate-y", "0deg");
    surface?.style.setProperty("--card-light-x", "28%");
    surface?.style.setProperty("--card-light-y", "20%");
  };

  return (
    <footer id="contact" className="lux-contact section-shell">
      <div className="contact-main page-grid">
        <p className="contact-eyebrow">{contact.eyebrow}</p>
        <h2>{contact.title}</h2>
        <p className="contact-body">{contact.body}</p>
        <a
          className="contact-whatsapp magnetic"
          href="https://wa.me/966544115077"
          target="_blank"
          rel="noreferrer"
          onPointerMove={tiltCard}
          onPointerLeave={resetCard}
        >
          <span className="whatsapp-card-surface">
            <span className="whatsapp-card-glow" aria-hidden="true" />
            <span className="whatsapp-copy">{contact.whatsapp}</span>
            <span className="whatsapp-arrow"><ArrowUpRight /></span>
          </span>
        </a>
      </div>
      <div className="contact-editorial">
        <div className="contact-directory">
          <a href="https://wa.me/966544115077" target="_blank" rel="noreferrer"><MessageCircle /><span>{contact.phone}</span><ArrowUpRight /></a>
          <a href="mailto:hello@zsdigitals.com" aria-label={`${contact.email} — ${contact.placeholder}`}><Mail /><span>{contact.email}<small>{contact.placeholder}</small></span><ArrowUpRight /></a>
          <div className="directory-item"><Camera /><span>{contact.instagram}<small>{contact.placeholder}</small></span><i aria-hidden="true">—</i></div>
          <div className="directory-item"><MapPin /><span>{contact.location}</span><i aria-hidden="true">—</i></div>
        </div>
        <div className="lux-footer-line">
          <span className="footer-logo-crop"><Image src="/zs-lockup.svg" alt="ZS Digitals" fill sizes="160px" /></span>
          <span>{copy.footer.line}</span><span>{copy.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
