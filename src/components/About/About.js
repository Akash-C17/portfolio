import React from "react";
import AboutCard from "./AboutCard";
import Github from "./Github";
import aboutImg from "../../Assets/about.png";
import { OPEN_SOURCE_HIGHLIGHTS } from "../../data/portfolioData";

function About() {
  return (
    <main>
      <section className="fd-page-head">
        <div className="fd-container">
          <h1 className="fd-h1">Engineering background and coursework</h1>
          <p className="fd-lead" style={{ marginBottom: 0 }}>
            Combining frontend architecture, 3D graphics in the browser, and applied data science coursework in Tamil Nadu.
          </p>
        </div>
      </section>

      <section className="fd-band-white">
        <div className="fd-container">
          <div className="fd-profile-grid">
            <div>
              <div className="fd-portrait-wrap" style={{ marginBottom: 24 }}>
                <img src={aboutImg} alt="Illustration of developer workspace" />
              </div>

              <div className="fd-contact-panel" style={{ marginTop: 0 }}>
                <div>
                  <h2 className="fd-h3">Direct contact</h2>
                  <p className="fd-copy">
                    Reach out at akashaadhi17@gmail.com for internships or engineering collaboration.
                  </p>
                </div>
                <div className="fd-actions">
                  <a
                    href="mailto:akashaadhi17@gmail.com"
                    className="fd-btn fd-btn-primary fd-btn-sm"
                  >
                    Send email
                  </a>
                </div>
              </div>
            </div>

            <AboutCard />
          </div>
        </div>
      </section>

      <section className="fd-band-navy" aria-labelledby="about-oss-heading">
        <div className="fd-container">
          <h2 id="about-oss-heading" className="fd-h2">
            Recent upstream pull requests
          </h2>
          <p className="fd-lead">
            43 public pull requests across documentation, React UI fixes, and developer tooling.
          </p>

          <div className="fd-pr-ledger">
            {OPEN_SOURCE_HIGHLIGHTS.map((item) => (
              <div key={item.repo} className="fd-pr-row">
                <div className="fd-pr-repo">{item.repo}</div>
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
