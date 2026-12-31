import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ts-footer">
      <div>
        <strong>Akash</strong> · B.Tech AI &amp; Data Science · Tamil Nadu, India · © {year}
      </div>
      <div className="ts-footer-links">
        <Link to="/project">Projects</Link>
        <Link to="/about">About</Link>
        <Link to="/resume">Resume</Link>
        <a href="mailto:cakashpvt@gmail.com">cakashpvt@gmail.com</a>
        <a href="https://github.com/Akash-C17" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/akashcdaeng" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </footer>
  );
}

export default Footer;
