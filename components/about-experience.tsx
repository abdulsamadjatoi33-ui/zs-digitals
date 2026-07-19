"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";
import { ContactFooter } from "@/components/contact-footer";
import { useLanguage } from "@/components/language-provider";
import { localePath } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

export function AboutExperience() {
  const root = useRef<HTMLElement>(null);
  const { copy, locale } = useLanguage();

  useLayoutEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".cinema-intro-line > span", { yPercent: 120, rotate: 3 }, {
        yPercent: 0, rotate: 0, duration: 1.35, stagger: 0.1, ease: "power4.out", delay: 0.15,
      });
      gsap.fromTo(".cinema-hero-detail", { opacity: 0, y: 28 }, {
        opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", delay: 0.75,
      });

      const hero = gsap.timeline({
        scrollTrigger: { trigger: ".cinema-hero", start: "top top", end: "bottom bottom", scrub: 1.25 },
      });
      hero
        .addLabel("opening", 0)
        .to(".cinema-hero-copy", { yPercent: -85, autoAlpha: 0, duration: 0.2 }, "opening+=0.06")
        .addLabel("echo", 0.22)
        .to(".intro-line-one", {
          xPercent: locale === "ar" ? 16 : -16,
          scale: 0.94,
          opacity: 0.045,
          filter: "blur(13px)",
          duration: 0.24,
        }, "echo")
        .to(".intro-line-two", {
          xPercent: locale === "ar" ? -11 : 11,
          scale: 1.04,
          opacity: 0.05,
          filter: "blur(15px)",
          duration: 0.24,
        }, "echo+=0.015")
        .to(".intro-line-three", {
          yPercent: -22,
          scaleX: 1.08,
          opacity: 0.035,
          filter: "blur(12px)",
          duration: 0.22,
        }, "echo+=0.03")
        .addLabel("saudiMessage", 0.5)
        .fromTo(".hero-second-act", { autoAlpha: 0, y: 65, scale: 0.92 }, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.24,
        }, "saudiMessage")
        .addLabel("exit", 0.84)
        .to(".hero-second-act", { autoAlpha: 0, y: -55, scale: 1.04, duration: 0.16 }, "exit");

      const words = gsap.utils.toArray<HTMLElement>(".manifesto-word");
      gsap.fromTo(words, { opacity: 0.24, y: 22, filter: "blur(3px)" }, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        stagger: 0.045,
        ease: "none",
        scrollTrigger: { trigger: ".cinema-manifesto", start: "top 78%", end: "top 6%", scrub: 0.75 },
      });
      gsap.to(".manifesto-rail", {
        yPercent: -38,
        ease: "none",
        scrollTrigger: { trigger: ".cinema-manifesto", start: "top bottom", end: "bottom top", scrub: 1.2 },
      });

      const serviceTrack = root.current?.querySelector<HTMLElement>(".service-track");
      const serviceStage = root.current?.querySelector<HTMLElement>(".service-stage");
      if (serviceTrack && serviceStage && window.innerWidth > 800) {
        const distance = () => Math.max(0, serviceTrack.scrollWidth - window.innerWidth);
        const serviceTween = gsap.to(serviceTrack, {
          x: () => (locale === "ar" ? distance() : -distance()),
          ease: "none",
          scrollTrigger: {
            trigger: ".cinema-services",
            start: "top top",
            end: () => `+=${distance() * 1.25}`,
            pin: serviceStage,
            scrub: 1.15,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>(".service-panel").forEach((panel) => {
          gsap.fromTo(panel.querySelector(".service-panel-title"), { yPercent: 65, rotateX: -35, opacity: 0.15 }, {
            yPercent: 0, rotateX: 0, opacity: 1, ease: "none",
            scrollTrigger: { trigger: panel, containerAnimation: serviceTween, start: "left 82%", end: "left 28%", scrub: 1 },
          });
        });
      }

      const methodPanels = gsap.utils.toArray<HTMLElement>(".method-cinema-panel");
      if (methodPanels.length) {
        gsap.set(methodPanels.slice(1), { autoAlpha: 0, yPercent: 16, scale: 0.92 });
        const methodTimeline = gsap.timeline({
          scrollTrigger: { trigger: ".method-cinema", start: "top top", end: "+=360%", pin: ".method-cinema-stage", scrub: 1.1 },
        });
        methodPanels.forEach((panel, index) => {
          if (index === 0) return;
          methodTimeline
            .to(methodPanels[index - 1], { autoAlpha: 0, yPercent: -16, scale: 1.08, duration: 0.45 })
            .to(panel, { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.55 }, "<0.12");
        });
      }

      gsap.utils.toArray<HTMLElement>(".cinema-stat").forEach((stat, index) => {
        gsap.fromTo(stat, { y: 100, opacity: 0, rotateX: -45 }, {
          y: 0, opacity: 1, rotateX: 0, duration: 1.2, delay: index * 0.08, ease: "power4.out",
          scrollTrigger: { trigger: stat, start: "top 88%" },
        });
      });

      const magneticItems = gsap.utils.toArray<HTMLElement>(".magnetic");
      const cleanups = magneticItems.map((item) => {
        const move = (event: PointerEvent) => {
          const bounds = item.getBoundingClientRect();
          gsap.to(item, {
            x: (event.clientX - bounds.left - bounds.width / 2) * 0.18,
            y: (event.clientY - bounds.top - bounds.height / 2) * 0.18,
            duration: 0.32,
            ease: "power2.out",
          });
        };
        const leave = () => gsap.to(item, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, .3)" });
        item.addEventListener("pointermove", move);
        item.addEventListener("pointerleave", leave);
        return () => {
          item.removeEventListener("pointermove", move);
          item.removeEventListener("pointerleave", leave);
        };
      });

      return () => cleanups.forEach((cleanup) => cleanup());
    }, root);

    return () => ctx.revert();
  }, [locale]);

  return (
    <main ref={root} className="lux-page cinema-page">
      <section className="cinema-hero">
        <div className="cinema-hero-stage">
          <div className="cinema-hero-meta cinema-hero-detail"><span>ZS DIGITALS</span><span>RIYADH / 24.7136° N</span></div>
          <h1 className="cinema-intro-title">
            <span className="cinema-intro-line intro-line-one"><span>{copy.hero.titleLead}</span></span>
            <span className="cinema-intro-line intro-line-two"><span>{copy.hero.titleAccent}</span></span>
            <span className="cinema-intro-line intro-line-three"><span>{copy.hero.titleEnd}</span></span>
          </h1>
          <div className="cinema-hero-copy cinema-hero-detail">
            <div>
              <Link className="kinetic-link magnetic" href={localePath(locale, "/portfolio")}>{copy.hero.primary}<ArrowUpRight /></Link>
              <a className="kinetic-link quiet magnetic" href="https://wa.me/966544115077" target="_blank" rel="noreferrer"><MessageCircle />{copy.hero.secondary}</a>
            </div>
          </div>
          <p className="hero-second-act">{copy.belief.side}</p>
          <a className="cinema-scroll cinema-hero-detail" href="#manifesto"><span>{copy.hero.scroll}</span><i /><ArrowDown /></a>
        </div>
      </section>

      <section id="manifesto" className="cinema-manifesto">
        <div className="manifesto-rail" aria-hidden="true"><span>DESIGN</span><span>DEVELOP</span><span>MOVE</span></div>
        <div className="manifesto-inner">
          <p className="cinema-kicker">{copy.belief.index}</p>
          <h2>{copy.belief.title.split(" ").map((word, index) => <span className="manifesto-word" key={`${word}-${index}`}>{word}</span>)}</h2>
          <div className="manifesto-foot"><p>{copy.belief.body}</p><span>{copy.belief.side}</span></div>
        </div>
      </section>

      <section className="services-prologue section-shell">
        <div className="cinema-section-heading">
          <p className="cinema-kicker">{copy.services.index} — {copy.services.eyebrow}</p>
          <h2>{copy.services.title}</h2>
          <p>{copy.services.intro}</p>
        </div>
      </section>

      <section className="cinema-services">
        <div className="service-stage">
          <div className="service-track">
            {copy.services.items.map((item, index) => (
              <article className={`service-panel service-tone-${index}`} key={item.title}>
                <span className="service-giant-index" aria-hidden="true">{item.number}</span>
                <div className="service-panel-copy">
                  <p>{item.tag}</p>
                  <h3 className="service-panel-title">{item.title}</h3>
                  <div><span>{item.number}</span><p>{item.text}</p></div>
                </div>
                <div className="service-orbit" aria-hidden="true"><i /><i /><i /><b /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="method-prologue section-shell">
        <div className="cinema-section-heading">
          <p className="cinema-kicker">{copy.method.index} — {copy.method.eyebrow}</p>
          <h2>{copy.method.title}</h2>
        </div>
      </section>

      <section className="method-cinema">
        <div className="method-cinema-stage">
          {copy.method.steps.map((step, index) => (
            <article className="method-cinema-panel" key={step.title}>
              <span className="method-ghost" aria-hidden="true">{step.number}</span>
              <div className="method-cinema-copy">
                <span>{step.number} / 04</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <div className={`method-object method-object-${index}`} aria-hidden="true"><i /><i /><i /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="cinema-standard section-shell">
        <div className="cinema-section-heading light-heading">
          <p className="cinema-kicker">{copy.proof.index} — {copy.proof.eyebrow}</p>
          <h2>{copy.proof.title}</h2>
        </div>
        <div className="cinema-stats">
          {copy.proof.stats.map((stat) => <div className="cinema-stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
        </div>
        <p className="cinema-note">{copy.proof.note}</p>
      </section>

      <ContactFooter />
    </main>
  );
}
