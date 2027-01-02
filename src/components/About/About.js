import React from "react";
import AboutCard from "./AboutCard";
import CopyEmailButton from "../CopyEmailButton";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { OPEN_SOURCE_HIGHLIGHTS } from "../../data/portfolioData";

function About() {
  useScrollReveal("about");

  return (
    <main id="main-content">
      <section className="fd-page-head">
        <div className="fd-container">
          <h1 className="fd-h1">Background &amp; Experience</h1>
          <p className="fd-lead" style={{ marginBottom: 0 }}>
            B.Tech in Artificial Intelligence and Data Science at Takshashila University, Tamil Nadu — focused on React, WebGL, and explainable ML.
          </p>
        </div>
      </section>

      <section className="fd-band-white" data-reveal="">
        <div className="fd-container">
          <div className="fd-bento-grid">
            <div className="fd-bento-card fd-bento-span-6 fd-bento-royal">
              <div className="fd-bento-kicker">Education · 2023–2027</div>
              <h2 className="fd-h3">Takshashila University</h2>
              <p className="fd-bento-sub">
                B.Tech Artificial Intelligence and Data Science · Tamil Nadu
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
                President of the AI &amp; DS Department Association, Organizer of Auristra 2026 Symposium, and SIH internal Lead Coordinator.
              </p>
            </div>

            <div className="fd-bento-card fd-bento-span-6">
              <h2 className="fd-h3">Focus &amp; Hackathons</h2>
              <ul className="fd-info-list">
                <li>Full-stack React &amp; Next.js applications shipped via CI/CD</li>
                <li>Interactive Three.js &amp; HTML5 Canvas 3D interfaces</li>
                <li>Applied PyTorch segmentation, Grad-CAM, and SHAP explainability</li>
                <li>SIH 2025, DATAthon SRM, XEclave (Xebia), SMVEC, Pravesha 2025</li>
              </ul>
            </div>

            <AboutCard />

            <div className="fd-contact-panel fd-bento-span-12" style={{ marginTop: 0 }}>
              <div>
                <h2 className="fd-h3">Direct Contact</h2>
                <p className="fd-copy">
                  Reach out at cakashpvt@gmail.com for software engineering roles or technical collaboration.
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
          <h2 id="about-oss-heading" className="fd-h2">
            Recent Upstream Pull Requests
          </h2>
          <p className="fd-lead">
            43 public pull requests covering React UI fixes, CLI flags, and diagnostics across open source.
          </p>

          <div className="fd-pr-ledger">
            {OPEN_SOURCE_HIGHLIGHTS.map((item) => (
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
    </main>
  );
}

export default About;
