import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import AboutCard from "./AboutCard";
import Github from "./Github";
import CopyEmailButton from "../CopyEmailButton";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { OPEN_SOURCE_HIGHLIGHTS } from "../../data/portfolioData";

const PR_TRACKS = ["All", "CLI & APIs", "UI & Diagnostics"];

const isCliTrack = (repo) =>
  repo.includes("SELLABLE") ||
  repo.includes("mcp-hitl-guard") ||
  repo.includes("browser-sense") ||
  repo.includes("egypt-id-js");

function About() {
  const [prFilter, setPrFilter] = useState("All");
  useScrollReveal(`about|${prFilter}`);

  const filteredPRs = useMemo(() => {
    if (prFilter === "All") return OPEN_SOURCE_HIGHLIGHTS;
    if (prFilter === "CLI & APIs") {
      return OPEN_SOURCE_HIGHLIGHTS.filter((item) => isCliTrack(item.repo));
    }
    return OPEN_SOURCE_HIGHLIGHTS.filter((item) => !isCliTrack(item.repo));
  }, [prFilter]);

  return (
    <main id="main-content">
      <section className="fd-page-head">
        <div className="fd-container">
          <div className="fd-section-head" style={{ marginBottom: 0 }}>
            <div>
              <h1 className="fd-h1">Engineering Background &amp; Coursework</h1>
              <p className="fd-lead" style={{ marginBottom: 0 }}>
                Combining frontend architecture, 3D graphics in the browser, and applied data science coursework at Takshashila University in Tamil Nadu.
              </p>
            </div>
            <div className="fd-hero-kicker-bar" style={{ marginBottom: 0 }}>
              <Link to="/project" className="fd-pill">
                11 Projects
              </Link>
              <Link to="/resume" className="fd-pill is-active">
                View Resume
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="fd-band-white" data-reveal="">
        <div className="fd-container">
          <div className="fd-bento-grid">
            <div className="fd-bento-card fd-bento-span-6 fd-bento-royal">
              <div className="fd-bento-kicker">Education · 2023–2027</div>
              <h2 className="fd-h3">Takshashila University</h2>
              <p className="fd-bento-sub">
                B.Tech Artificial Intelligence and Data Science · Tamil Nadu, India
              </p>
              <div className="fd-bento-stat-row">
                <div>
                  <strong>7.85 / 10</strong>
                  <span>Cumulative GPA</span>
                </div>
                <div>
                  <strong>43+</strong>
                  <span>Public PRs</span>
                </div>
              </div>
              <p className="fd-bento-foot">
                President of the AI and Data Science Department Association, Organizer of Auristra 2026 Technical Symposium, and Lead Coordinator for Smart India Hackathon internal rounds.
              </p>
            </div>

            <div className="fd-bento-card fd-bento-span-6">
              <h2 className="fd-h3">Focus Areas &amp; Hackathons</h2>
              <ul className="fd-info-list">
                <li>Full-stack React &amp; Next.js applications deployed via CI/CD</li>
                <li>Interactive Three.js &amp; HTML5 Canvas 3D browser interfaces</li>
                <li>Applied PyTorch segmentation, Grad-CAM, and SHAP explainability</li>
                <li>Competitor across SIH 2025, DATAthon SRM, XEclave (Xebia), SMVEC 24-Hour, Pravesha 2025</li>
              </ul>
            </div>

            <AboutCard />

            <div className="fd-contact-panel fd-bento-span-12" style={{ marginTop: 0 }}>
              <div>
                <h2 className="fd-h3">Direct Contact</h2>
                <p className="fd-copy">
                  Reach out at cakashpvt@gmail.com for software engineering internships, freelance builds, or ML research collaboration.
                </p>
              </div>
              <div className="fd-actions">
                <a
                  href="mailto:cakashpvt@gmail.com"
                  className="fd-btn fd-btn-primary fd-btn-sm"
                >
                  Send Email
                </a>
                <CopyEmailButton />
                <a
                  href="https://github.com/Akash-C17"
                  target="_blank"
                  rel="noreferrer"
                  className="fd-btn fd-btn-secondary fd-btn-sm"
                >
                  GitHub Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="fd-band-navy" aria-labelledby="about-oss-heading" data-reveal="">
        <div className="fd-container">
          <div className="fd-pr-header">
            <div>
              <h2 id="about-oss-heading" className="fd-h2">
                Recent Upstream Pull Requests
              </h2>
              <p className="fd-lead" style={{ marginBottom: 0 }}>
                43 public pull requests across documentation, React UI fixes, and developer tooling.
              </p>
            </div>

            <div className="fd-pr-filters" role="group" aria-label="Filter pull requests">
              {PR_TRACKS.map((track) => (
                <button
                  key={track}
                  type="button"
                  aria-pressed={prFilter === track}
                  className={`fd-pr-filter-btn ${prFilter === track ? "is-active" : ""}`}
                  onClick={() => setPrFilter(track)}
                >
                  {track}
                </button>
              ))}
            </div>
          </div>

          <div className="fd-pr-ledger" style={{ marginTop: 20 }}>
            {filteredPRs.map((item) => (
              <a
                key={item.repo}
                href={`https://github.com/${item.repo}`}
                target="_blank"
                rel="noreferrer"
                className="fd-pr-row"
                aria-label={`Open ${item.repo} on GitHub`}
              >
                <div className="fd-pr-repo" translate="no">
                  {item.repo}
                </div>
                <div className="fd-pr-note">
                  <span>{item.note}</span>
                  <span className="fd-pr-arrow" aria-hidden="true">↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Github />
    </main>
  );
}

export default About;
