import Image from "next/image";
import Navbar from "@/components/Navbar";
import HeroScene from "@/components/HeroScene";
import {
  ArrowUpRightIcon,
  BehanceIcon,
  FlowerIcon,
  LinkedInIcon,
  PlusIcon,
} from "@/components/icons";

function Socials() {
  return (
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
  );
}

export default function Hero({ onMenuOpen }) {
  return (
    <div className="hero-shell" id="home">
      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <HeroScene />
        <Navbar onMenuOpen={onMenuOpen} />

        <p className="hero-exp">With 7+ Years of Experience</p>

        <div className="hero-head">
          <h1>
            <span>Designing</span>
            <span>Digital Products</span>
          </h1>
        </div>

        <div className="hero-portrait">
          <Image
            src="/portrait-cutout.png"
            alt="Portrait of Emily Carter"
            width={877}
            height={1044}
            priority
            sizes="(max-width: 860px) 74vw, 520px"
          />
        </div>

        <aside className="hero-panel hero-panel--left">
          <PlusIcon className="panel-plus panel-plus--tl" />
          <PlusIcon className="panel-plus panel-plus--tr" />
          <PlusIcon className="panel-plus panel-plus--bl" />
          <PlusIcon className="panel-plus panel-plus--br" />
          <p>
            Hey, I am Emily, I help business to turn complex ideas into simple,
            intuitive digital experiences.
          </p>
          <a className="pill-dark" href="mailto:hello@emilycarter.design">
            <span>Book A Call</span>
            <span className="pill-dark-circle">
              <ArrowUpRightIcon />
            </span>
          </a>
        </aside>

        <aside className="hero-panel hero-panel--right">
          <PlusIcon className="panel-plus panel-plus--tl" />
          <PlusIcon className="panel-plus panel-plus--tr" />
          <PlusIcon className="panel-plus panel-plus--bl" />
          <PlusIcon className="panel-plus panel-plus--br" />
          <p>
            This portfolio showcases my journey as a UX/UI designer that
            reflects my passion for design.
          </p>
          <Socials />
        </aside>

        <span className="hero-dash" aria-hidden="true" />
      </section>
    </div>
  );
}
