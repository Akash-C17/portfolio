import React from "react";
import AboutCard from "./AboutCard";
import Github from "./Github";
import CopyEmailButton from "../CopyEmailButton";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { OPEN_SOURCE_HIGHLIGHTS } from "../../data/portfolioData";

function About() {
  useScrollReveal("about");
  return (
    <main id="main-content">
      <section className="fd-page-head">
        <div className="fd-container">
          <h1 className="fd-h1">Engineering Background and Coursework</h1>
          <p className="fd-lead" style={{ marginBottom: 0 }}>
            Combining frontend architecture, 3D graphics in the browser, and applied data science coursework in Tamil Nadu.
          </p>
        </div>
      </section>

      <section className="fd-band-white" data-reveal="">
        <div className="fd-container">
          <div className="fd-profile-grid">
            <div>
              <div className="fd-info-block">
                <h2 className="fd-h3">Focus and Hackathons</h2>
                <ul className="fd-info-list">
                  <li>Full-stack React &amp; Next.js web applications deployed via CI/CD</li>
                  <li>Interactive Three.js &amp; HTML5 Canvas 3D browser graphics</li>
                  <li>Applied PyTorch segmentation, Grad-CAM, and SHAP explainability</li>
                  <li>SIH 2025, DATAthon SRM, XEclave (Xebia), SMVEC, Pravesha 2025</li>
                </ul>
              </div>

              <div className="fd-contact-panel" style={{ marginTop: 20 }}>
                <div>
                  <h2 className="fd-h3">Direct Contact</h2>
                  <p className="fd-copy">
                    Reach out at cakashpvt@gmail.com for internships or engineering collaboration.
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
                </div>
              </div>
            </div>

            <AboutCard />
          </div>
        </div>
      </section>

      <section className="fd-band-navy" aria-labelledby="about-oss-heading" data-reveal="">
        <div className="fd-container">
          <h2 id="about-oss-heading" className="fd-h2">
            Recent Upstream Pull Requests
          </h2>
          <p className="fd-lead">
            43 public pull requests across documentation, React UI fixes, and developer tooling.
          </p>

          <div className="fd-pr-ledger">
            {OPEN_SOURCE_HIGHLIGHTS.map((item) => (
              <div key={item.repo} className="fd-pr-row">
                <div className="fd-pr-repo" translate="no">
                  {item.repo}
                </div>
                <div className="fd-pr-note">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Github />
    </main>
  );
}

export default About;
