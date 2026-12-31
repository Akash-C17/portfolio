import React, { useState } from "react";
import { Link } from "react-router-dom";
import Home2 from "./Home2";
import { PROJECTS } from "../../data/portfolioData";

const STAGE_PROJECTS = PROJECTS.slice(0, 4);

function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STAGE_PROJECTS[activeIndex];

  return (
    <main>
      <section className="fd-hero">
        <div className="fd-container">
          <div className="fd-hero-grid">
            <div className="fd-hero-reveal">
              <h1 className="fd-h1">
                Software built for the web, 3D, and AI.
              </h1>
              <p className="fd-lead">
                I am Akash, a B.Tech AI and Data Science undergraduate in Tamil Nadu building React applications, Three.js canvases, and applied ML tools across 11 shipped builds and 43 public pull requests.
              </p>

              <div className="fd-actions">
                <Link to="/project" className="fd-btn fd-btn-primary">
                  Explore projects
                </Link>
                <Link to="/resume" className="fd-btn fd-btn-secondary">
                  View resume
                </Link>
              </div>
            </div>

            <div className="fd-stage fd-hero-reveal" aria-label="Live deployment switcher">
              <div className="fd-stage-tabs" role="tablist" aria-label="Featured live projects">
                {STAGE_PROJECTS.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    className={`fd-stage-tab ${idx === activeIndex ? "is-active" : ""}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    {project.title}
                  </button>
                ))}
              </div>

              <div className="fd-stage-frame">
                <img src={current.imgPath} alt={`${current.title} application preview`} />
              </div>

              <div className="fd-stage-caption">
                <div>
                  <h2 className="fd-stage-title">{current.title}</h2>
                  <p className="fd-stage-desc">{current.subtitle}</p>
                </div>
                <div className="fd-actions">
                  {current.demoLink && (
                    <a
                      href={current.demoLink}
                      target="_blank"
                      rel="noreferrer"
                      className="fd-btn fd-btn-primary fd-btn-sm"
                    >
                      Open live site
                    </a>
                  )}
                  <a
                    href={current.ghLink}
                    target="_blank"
                    rel="noreferrer"
                    className="fd-btn fd-btn-secondary fd-btn-sm"
                  >
                    Read source
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Home2 />
    </main>
  );
}

export default Home;
