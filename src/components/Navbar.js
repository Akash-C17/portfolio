import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function NavBar({ onOpenCommand }) {
  const location = useLocation();
  const current = location.pathname;
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const doc = document.documentElement;
      const y = window.scrollY;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      setProgress(ratio);
      setScrolled(y > 24);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [current]);

  return (
    <header className={`fd-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="fd-container fd-header-inner">
        <Link to="/" className="fd-brand" rel="home" translate="no">
          Akash
        </Link>

        <nav className="fd-nav" aria-label="Primary">
          <Link to="/" aria-current={current === "/" ? "page" : undefined}>
            Overview
          </Link>
          <Link to="/project" aria-current={current === "/project" ? "page" : undefined}>
            Projects
          </Link>
          <Link to="/about" aria-current={current === "/about" ? "page" : undefined}>
            About
          </Link>
          <Link to="/resume" aria-current={current === "/resume" ? "page" : undefined}>
            Resume
          </Link>
          <a href="https://github.com/Akash-C17" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </nav>

        <div className="fd-header-actions">
          {onOpenCommand && (
            <button
              type="button"
              className="fd-cmd-trigger"
              onClick={onOpenCommand}
              aria-label="Open quick search palette (Ctrl+K)"
            >
              <span>Search</span>
              <kbd>Ctrl K</kbd>
            </button>
          )}
          <a href="mailto:cakashpvt@gmail.com" className="fd-nav-cta">
            Get in Touch
          </a>
        </div>
      </div>
      <div className="fd-scroll-track" aria-hidden="true">
        <div
          className="fd-scroll-fill"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </header>
  );
}

export default NavBar;
