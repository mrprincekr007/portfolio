import {
  DownloadIcon,
  MenuIcon,
  PhoneIcon,
} from "@/components/icons";

export default function Navbar({ onMenuOpen }) {
  return (
    <header className="nav">
      <div className="nav-group">
        <a className="pill" href="mailto:hello@emilycarter.design">
          <span>Let&apos;s Talk</span>
          <span className="pill-icon">
            <PhoneIcon />
          </span>
        </a>
        <a
          className="pill pill--resume"
          href="/emily-carter-resume.pdf"
          download="Emily-Carter-Resume.pdf"
        >
          <span>My Resume</span>
          <span className="pill-icon">
            <DownloadIcon />
          </span>
        </a>
        <button
          className="menu-btn"
          type="button"
          onClick={onMenuOpen}
          aria-label="Open menu"
          aria-haspopup="dialog"
        >
          <MenuIcon />
        </button>
      </div>
    </header>
  );
}
