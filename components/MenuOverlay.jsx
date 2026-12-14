"use client";

import { useEffect } from "react";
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

export default function MenuOverlay({ open, onClose }) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const handleNavigate = (event, href) => {
    event.preventDefault();
    onClose();
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  return (
    <div
      className={`menu-overlay ${open ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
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
          <a
            key={link.href}
            className="menu-link"
            href={link.href}
            style={{ "--i": index }}
            onClick={(event) => handleNavigate(event, link.href)}
          >
            <span className="num">{link.num}</span>
            {link.label}
          </a>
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
    </div>
  );
}
