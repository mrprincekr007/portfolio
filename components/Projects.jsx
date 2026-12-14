"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRightIcon,
  CloseIcon,
} from "@/components/icons";

const projects = [
  {
    num: "01",
    title: "Software Agency Website | Business Website",
    desc: "Mobile-first landing page, redesign for improving user experience.",
    image: "/assets/project-software-agency.png",
    width: 300,
    height: 185,
    alt: "Software agency website design presentation",
  },
  {
    num: "02",
    title: "Real Estate Landing Page | SaaS Platform",
    desc: "Mobile-first landing page, redesign for improving user experience.",
    image: "/assets/project-real-estate.png",
    width: 310,
    height: 200,
    alt: "Real estate landing page design presentation",
  },
  {
    num: "03",
    title: "Open Mail Marketing Website | FinTech Product",
    desc: "Mobile-first landing page, redesign for improving user experience.",
    image: "/assets/project-mail-marketing.png",
    width: 300,
    height: 190,
    alt: "Email marketing platform website design presentation",
  },
  {
    num: "04",
    title: "User-Centric And Intuitive | Business Website",
    desc: "Mobile-first landing page, redesign for improving user experience.",
    image: "/assets/project-business-website.png",
    width: 300,
    height: 200,
    alt: "Business website design presentation",
  },
];

const tags = [
  "User Experience Research",
  "Clean Wire Framing",
  "Rapid Prototype Testing",
  "Usability Flow Testing",
  "Smart Interaction Design",
];

export default function Projects() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setActive(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [active]);

  return (
    <section className="projects" id="work">
      <div className="container">
        <div className="projects-intro-row" data-reveal>
          <span className="mini-label">Featured Projects</span>
          <p className="projects-intro">
            Each project showcases my approach to solving real-world problems
            through user-centered design. By combining research, strategy, and
            modern UI principles, I create digital products that are intuitive,
            visually refined, and built to deliver measurable results.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project, index) => (
            <article
              className="project-row"
              key={project.num}
              data-reveal
              style={{ "--reveal-delay": `${index * 80}ms` }}
            >
              <span className="project-num">{project.num}</span>

              <div className="project-copy">
                <h3>{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <ul className="project-tags">
                  {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="project-link"
                  onClick={() => setActive(project)}
                >
                  View Details
                  <ArrowUpRightIcon />
                </button>
              </div>

              <div className="project-media">
                <Image
                  src={project.image}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  sizes="(max-width: 860px) 92vw, 360px"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="projects-cta" data-reveal>
          <a
            className="pill-dark pill-dark--lg"
            href="mailto:hello@emilycarter.design"
          >
            <span>Let&apos;s Talk For Your Next Project</span>
            <span className="pill-dark-circle">
              <ArrowUpRightIcon />
            </span>
          </a>
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            onClick={() => setActive(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className="lightbox-inner"
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
            >
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setActive(null)}
                aria-label="Close project details"
              >
                <CloseIcon />
              </button>
              <div className="lightbox-media">
                <Image
                  src={active.image}
                  alt={active.alt}
                  width={active.width * 2}
                  height={active.height * 2}
                  sizes="(max-width: 900px) 92vw, 840px"
                />
              </div>
              <div className="lightbox-caption">
                <span className="project-num">{active.num}</span>
                <div>
                  <h3>{active.title}</h3>
                  <p>{active.desc}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
