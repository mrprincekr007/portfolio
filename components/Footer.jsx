import {
  ArrowUpRightIcon,
  BehanceIcon,
  FlowerIcon,
  LinkedInIcon,
} from "@/components/icons";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-inner">
        <p className="footer-eyebrow">Have a project in mind?</p>
        <h2>Let&apos;s build something great together.</h2>
        <a className="footer-mail" href="mailto:hello@emilycarter.design">
          hello@emilycarter.design
          <span className="footer-mail-circle">
            <ArrowUpRightIcon />
          </span>
        </a>

        <div className="footer-socials">
          <a
            className="social social--dark"
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a
            className="social social--dark"
            href="https://www.behance.net/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Behance"
          >
            <BehanceIcon />
          </a>
          <a
            className="social social--dark"
            href="https://dribbble.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dribbble"
          >
            <FlowerIcon />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 Emily Carter. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#story">My Story</a>
          <a href="#work">Featured Projects</a>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
