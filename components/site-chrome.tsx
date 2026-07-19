"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Languages, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { localeCookie, localePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function SiteChrome() {
  const pathname = usePathname();
  const { copy, locale, opposite } = useLanguage();
  const [open, setOpen] = useState(false);
  const isPortfolio = pathname.endsWith("/portfolio");
  const switchHref = localePath(opposite, isPortfolio ? "/portfolio" : "");
  const links = [
    { href: localePath(locale), label: copy.nav.about, active: !isPortfolio },
    { href: localePath(locale, "/portfolio"), label: copy.nav.work, active: isPortfolio },
  ];

  const saveLocale = () => {
    document.cookie = `${localeCookie}=${opposite}; path=/; max-age=31536000; samesite=lax`;
    setOpen(false);
  };

  return (
    <>
      <header className="lux-header">
        <Link href={localePath(locale)} className="lux-brand" aria-label="ZS Digitals home">
          <span className="lux-brand-image">
            <Image src="/zs-monogram.svg" alt="" fill sizes="52px" priority />
          </span>
          <span className="lux-brand-type"><b>ZS</b><small>Digitals</small></span>
        </Link>

        <nav className="lux-nav" aria-label={copy.nav.menu}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={cn("lux-nav-link", link.active && "active")}>
              <span>{link.label}</span><i />
            </Link>
          ))}
        </nav>

        <div className="lux-actions">
          <Link href={switchHref} className="locale-link" onClick={saveLocale}>
            <Languages size={15} /><span>{copy.nav.switch}</span>
          </Link>
          <a className="header-project-link" href="#contact">
            <span>{copy.nav.contact}</span><ArrowUpRight size={15} />
          </a>
          <button className="lux-menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-navigation">
            {open ? <X /> : <Menu />}<span className="sr-only">{open ? copy.nav.close : copy.nav.menu}</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.aside id="mobile-navigation" className="lux-mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mobile-weave" aria-hidden="true">{Array.from({ length: 14 }, (_, index) => <i key={index} />)}</div>
            <nav>
              {links.map((link, index) => (
                <motion.div key={link.href} initial={{ y: 35, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.12 + index * 0.09 }}>
                  <Link href={link.href} onClick={() => setOpen(false)}>
                    <small>0{index + 1}</small><span>{link.label}</span><ArrowUpRight />
                  </Link>
                </motion.div>
              ))}
            </nav>
            <Link className="mobile-locale" href={switchHref} onClick={saveLocale}>{copy.nav.switch}</Link>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
