import React from "react";
import { Link, useLocation } from "react-router-dom";

function NavBar() {
  const location = useLocation();
  const current = location.pathname;

  return (
    <header className="ts-subnav">
      <Link to="/" className="ts-subnav-brand" rel="home">
        Akash
      </Link>
      <nav className="ts-subnav-links" aria-label="Primary">
        <Link to="/" aria-current={current === "/" ? "page" : undefined}>
          Home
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
        <a
          href="https://github.com/Akash-C17"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </nav>
    </header>
  );
}

export default NavBar;
