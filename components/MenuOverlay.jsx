"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import {
  CloseIcon,
  FlowerIcon,
  LinkedInIcon,
  BehanceIcon,
} from "@/components/icons";

const links = [
  { num: "01", label: "Home", href: "#home" },
  { num: "02", label: "My Story", href: "#story" },
  { num: "03", label: "Featured Projects", href: "#work" },
  { num: "04", label: "Contact", href: "#contact" },
];

export default function MenuOverlay({ onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [onClose]);

  const handleNavigate = (event, href) => {
    event.preventDefault();
    onClose();
    window.setTimeout(() => {
      const target = document.querySelector(href);
      if (!target) return;
      const lenis = window.__lenis;
      if (lenis) {
        lenis.start();
        lenis.scrollTo(target);
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 430);
  };

  return (
    <motion.div
      className="menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <div className="bg-grid" aria-hidden="true" />

      <div className="menu-top">
        <span className="menu-brand">
          Emily<span>.</span>
        </span>
        <button
          className="menu-close"
          type="button"
          onClick={onClose}
          aria-label="Close menu"
        >
          <CloseIcon />
        </button>
      </div>

      <nav className="menu-links">
        {links.map((link, index) => (
          <motion.a
            key={link.href}
            className="menu-link"
            href={link.href}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{
              duration: 0.45,
              ease: [0.22, 0.61, 0.36, 1],
              delay: 0.08 + index * 0.06,
            }}
            onClick={(event) => handleNavigate(event, link.href)}
          >
            <span className="num">{link.num}</span>
            {link.label}
          </motion.a>
        ))}
      </nav>

      <div className="menu-foot">
        <a href="mailto:hello@emilycarter.design">
          hello@emilycarter.design
        </a>
        <div className="socials">
          <a
            className="social"
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a
            className="social"
            href="https://www.behance.net/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Behance"
          >
            <BehanceIcon />
          </a>
          <a
            className="social"
            href="https://dribbble.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dribbble"
          >
            <FlowerIcon />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
