"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";
import { ContactFooter } from "@/components/contact-footer";
import { useLanguage } from "@/components/language-provider";

gsap.registerPlugin(ScrollTrigger);

function ProjectArtifact({ index }: { index: number }) {
  return (
    <div className={`project-artifact artifact-${index}`} aria-hidden="true">
      <div className="artifact-halo halo-one" />
      <div className="artifact-halo halo-two" />
      <div className="artifact-core"><i /><i /><i /><b /></div>
      <span className="artifact-axis axis-x" /><span className="artifact-axis axis-y" />
    </div>
  );
}

// Sites with a real bundled hero image render it as the scene backdrop.
const SCENE_IMAGE: Record<string, string> = {
  verdure: "/work/verdure.webp",
  apex: "/work/apex.webp",
  cedarstone: "/work/cedarstone.webp",
  auren: "/work/auren.webp",
  nuraya: "/work/nuraya.webp",
  createculture: "/work/createculture.webp",
};

// Full-bleed atmospheric backdrop that makes each scene feel like the real
// site: a darkened brand-toned image (where we have one) plus a texture layer
// tuned to that brand. Sits behind all scene copy; readability preserved by
// the scrim gradient defined in CSS.
function SceneBackdrop({ projectKey }: { projectKey: string }) {
  const image = SCENE_IMAGE[projectKey];
  return (
    <div className={`scene-backdrop backdrop-${projectKey}`} aria-hidden="true">
      {image && (
        <div className="scene-photo" style={{ backgroundImage: `url(${image})` }} />
      )}
      <div className="scene-texture" />
      <div className="scene-scrim" />
    </div>
  );
}

export function PortfolioExperience() {
  const root = useRef<HTMLElement>(null);
  const { copy, locale } = useLanguage();
  const portfolio = copy.portfolio;

  useLayoutEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".portfolio-title-line > span", { yPercent: 120, rotate: 4 }, {
        yPercent: 0, rotate: 0, duration: 1.35, stagger: 0.13, ease: "power4.out", delay: 0.15,
      });
      gsap.fromTo(".portfolio-hero-detail", { opacity: 0, y: 25 }, {
        opacity: 1, y: 0, duration: 0.9, stagger: 0.08, delay: 0.65, ease: "power3.out",
      });

      const intro = gsap.timeline({
        scrollTrigger: { trigger: ".portfolio-cinema-hero", start: "top top", end: "bottom bottom", scrub: 1.2 },
      });
      intro
        .to(".portfolio-title-line:first-child", { xPercent: locale === "ar" ? 34 : -34, opacity: 0.08, scale: 0.8 }, 0)
        .to(".portfolio-title-line:last-child", { xPercent: locale === "ar" ? -30 : 30, scale: 1.18 }, 0)
        .to(".portfolio-hero-intro", { y: -100, opacity: 0 }, 0)
        .to(".portfolio-count", { scale: 4, opacity: 0, rotate: locale === "ar" ? -80 : 80 }, 0.08);

      gsap.utils.toArray<HTMLElement>(".project-cinema-scene").forEach((scene, index) => {
        const stage = scene.querySelector<HTMLElement>(".project-cinema-stage");
        const artifact = scene.querySelector<HTMLElement>(".project-artifact");
        const photo = scene.querySelector<HTMLElement>(".scene-photo");
        const title = scene.querySelector<HTMLElement>(".project-cinema-title");
        const statement = scene.querySelector<HTMLElement>(".project-cinema-statement");
        if (!stage || !artifact || !title || !statement) return;

        const timeline = gsap.timeline({
          scrollTrigger: { trigger: scene, start: "top top", end: "bottom bottom", scrub: 1.25 },
        });
        timeline
          .fromTo(artifact, { scale: 0.42, rotate: -35 * (index % 2 ? -1 : 1), opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.32, ease: "power3.out" }, 0)
          .fromTo(title, { yPercent: 85, opacity: 0, rotateX: -40 }, { yPercent: 0, opacity: 1, rotateX: 0, duration: 0.28 }, 0.08)
          .fromTo(statement, { y: 45, opacity: 0 }, { y: 0, opacity: 1, duration: 0.22 }, 0.14)
          .to(artifact, { scale: 1.7, rotate: 105 * (index % 2 ? -1 : 1), xPercent: locale === "ar" ? -34 : 34, filter: "blur(7px)", duration: 0.38 }, 0.62)
          .to(title, { yPercent: -80, opacity: 0, duration: 0.28 }, 0.68)
          .to(statement, { y: -35, opacity: 0, duration: 0.24 }, 0.72)
          .to(stage, { clipPath: index === portfolio.projects.length - 1 ? "inset(0 0 0 0)" : "inset(0 0 7% 0)", duration: 0.2 }, 0.8);

        if (photo) {
          // Slow Ken Burns drift so the backdrop feels alive as the scene plays.
          gsap.fromTo(photo, { scale: 1.16, yPercent: -4 }, {
            scale: 1.28, yPercent: 4, ease: "none",
            scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: 1 },
          });
        }

        gsap.to(scene.querySelectorAll(".artifact-halo"), {
          rotate: index % 2 ? -280 : 280,
          ease: "none",
          scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });

      gsap.fromTo(".portfolio-invitation p", { yPercent: 100, opacity: 0 }, {
        yPercent: 0, opacity: 1, duration: 1.2, ease: "power4.out",
        scrollTrigger: { trigger: ".portfolio-invitation", start: "top 75%" },
      });
    }, root);

    return () => ctx.revert();
  }, [locale]);

  return (
    <main ref={root} className="lux-page portfolio-cinema-page">
      <section className="portfolio-cinema-hero">
        <div className="portfolio-cinema-hero-stage">
          <p className="portfolio-kicker portfolio-hero-detail"><span>ZS / SELECTED WORK</span>{portfolio.eyebrow}</p>
          <h1>
            <span className="portfolio-title-line"><span>{portfolio.titleLead}</span></span>
            <span className="portfolio-title-line"><span>{portfolio.titleAccent}</span></span>
          </h1>
          <p className="portfolio-hero-intro portfolio-hero-detail">{portfolio.intro}</p>
          <span className="portfolio-count portfolio-hero-detail">0{portfolio.projects.length}</span>
          <a className="portfolio-scroll portfolio-hero-detail" href="#projects"><span>01—0{portfolio.projects.length}</span><ArrowDown /></a>
        </div>
      </section>

      <section id="projects" className="portfolio-cinema-projects">
        {portfolio.projects.map((project, index) => (
          <article className={`project-cinema-scene scene-tone-${project.tone} scene-${project.key}`} key={project.name}>
            <div className="project-cinema-stage">
              <SceneBackdrop projectKey={project.key} />
              <span className="project-ghost-name" aria-hidden="true">{project.name}</span>
              <div className="project-cinema-meta"><span>{project.number} / 0{portfolio.projects.length}</span><span>{project.type}</span><span>{project.year}</span></div>
              <div className="project-cinema-copy">
                <h2 className="project-cinema-title">{project.name}</h2>
                <p className="project-cinema-statement">{project.statement}</p>
                <a className="project-placeholder project-live-link" href={project.link} target="_blank" rel="noopener noreferrer">{portfolio.placeholder}<ArrowUpRight size={14} /></a>
              </div>
              <ProjectArtifact index={index} />
              <span className="project-scene-index" aria-hidden="true">0{index + 1}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="portfolio-invitation section-shell">
        <span>ZS / 007</span>
        <div><p>{locale === "ar" ? "مشروعك ممكن يكون التجربة القادمة." : "Your project could become the next experience."}</p></div>
        <a className="magnetic" href="#contact">{copy.nav.contact}<ArrowUpRight /></a>
      </section>

      <ContactFooter />
    </main>
  );
}
