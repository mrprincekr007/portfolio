"use client";

import { useCallback, useEffect, useState } from "react";
import Hero from "@/components/Hero";
import SectionTabs from "@/components/SectionTabs";
import Story from "@/components/Story";
import Certificates from "@/components/Certificates";
import Projects from "@/components/Projects";
import RecentDesigns from "@/components/RecentDesigns";
import Footer from "@/components/Footer";
import MenuOverlay from "@/components/MenuOverlay";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Hero onMenuOpen={openMenu} />
      <SectionTabs />
      <Story />
      <Certificates />
      <Projects />
      <RecentDesigns />
      <Footer />
      <MenuOverlay open={menuOpen} onClose={closeMenu} />
    </>
  );
}
