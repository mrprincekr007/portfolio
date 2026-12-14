"use client";

import { useEffect } from "react";

export default function Experience() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] =
        await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("lenis"),
        ]);
      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);

      let lenis = null;
      let ticker = null;
      let onClick = null;

      if (!reduced) {
        lenis = new Lenis({ duration: 1.05, smoothWheel: true });
        window.__lenis = lenis;

        lenis.on("scroll", ScrollTrigger.update);
        ticker = (time) => lenis.raf(time * 1000);
        gsap.ticker.add(ticker);
        gsap.ticker.lagSmoothing(0);

        onClick = (event) => {
          const anchor = event.target.closest?.('a[href^="#"]');
          if (!anchor || anchor.closest(".menu-overlay")) return;
          const href = anchor.getAttribute("href");
          if (!href || href === "#") return;
          const target = document.querySelector(href);
          if (!target) return;
          event.preventDefault();
          lenis.scrollTo(target);
        };
        document.addEventListener("click", onClick);
      }

      const ctx = gsap.context(() => {
        if (reduced) return;

        gsap.fromTo(
          ".hero-portrait img",
          { yPercent: -1.5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          ".hero-head",
          { y: 0 },
          {
            y: -56,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        gsap.from(".blob", {
          scale: 0.92,
          autoAlpha: 0,
          y: 22,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".blob-row",
            start: "top 86%",
            once: true,
          },
        });

        gsap.from(".cert-card", {
          y: 28,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: {
            trigger: ".cert-grid",
            start: "top 88%",
            once: true,
          },
        });

        gsap.utils.toArray(".project-media img").forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -3 },
            {
              yPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: img,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });

        gsap.utils.toArray(".stat-number").forEach((el) => {
          const finalText = el.textContent.trim();
          const target = parseInt(finalText.replace(/\D/g, ""), 10);
          const suffix = finalText.replace(/[0-9]/g, "");
          if (!target) return;

          const counter = { value: 0 };
          ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () => {
              gsap.to(counter, {
                value: target,
                duration: 1.7,
                ease: "power2.out",
                onUpdate: () => {
                  el.textContent = `${Math.round(counter.value)}${suffix}`;
                },
                onComplete: () => {
                  el.textContent = finalText;
                },
              });
            },
          });
        });

        ScrollTrigger.refresh();
      });

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);

      cleanup = () => {
        window.removeEventListener("load", refresh);
        ctx.revert();
        if (onClick) document.removeEventListener("click", onClick);
        if (ticker) gsap.ticker.remove(ticker);
        if (lenis) {
          lenis.destroy();
          if (window.__lenis === lenis) delete window.__lenis;
        }
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return null;
}
