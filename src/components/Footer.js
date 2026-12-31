import React from "react";
import { Link } from "react-router-dom";
import CopyEmailButton from "./CopyEmailButton";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="fd-footer">
      <div className="fd-container fd-footer-inner">
        <div className="fd-footer-meta">
          <strong translate="no">Akash</strong>
          <span>B.Tech AI and Data Science, Tamil Nadu</span>
          <span>© {year}</span>
        </div>
        <nav className="fd-footer-links" aria-label="Footer">
          <Link to="/project">Projects</Link>
          <Link to="/about">About</Link>
          <Link to="/resume">Resume</Link>
          <CopyEmailButton compact />
          <a href="https://github.com/Akash-C17" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/akashcdaeng" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
