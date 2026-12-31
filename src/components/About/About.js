import React from "react";
import Github from "./Github";
import Aboutcard from "./AboutCard";
import { CORE_STACK, OPEN_SOURCE_HIGHLIGHTS } from "../../data/portfolioData";

function About() {
  return (
    <main className="ts-page-wrap">
      <div className="ts-about-grid">
        <div>
          <h1 className="ts-heading">About Akash</h1>
          <Aboutcard />

          <div className="ts-about-panel" style={{ marginTop: "2.5rem" }}>
            <h2 className="ts-heading" style={{ fontSize: "clamp(1.3rem, 2vw, 1.75rem)" }}>
              Technical Skillset
            </h2>
            <div className="ts-stack-list">
              {CORE_STACK.map((item) => (
                <span key={item} className="ts-stack-item">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="ts-about-panel">
            <h2 className="ts-heading" style={{ fontSize: "clamp(1.3rem, 2vw, 1.75rem)", marginBottom: "0.75rem" }}>
              Education
            </h2>
            <p className="ts-copy">
              <strong>Takshashila University, Tindivanam</strong> (2023–2027)
              <br />
              B.Tech in Artificial Intelligence &amp; Data Science · CGPA: 7.85/10
            </p>
          </div>

          <div className="ts-about-panel">
            <h2 className="ts-heading" style={{ fontSize: "clamp(1.3rem, 2vw, 1.75rem)", marginBottom: "0.75rem" }}>
              Leadership &amp; Hackathons
            </h2>
            <p className="ts-copy">
              President, AI &amp; Data Science Association
              <br />
              Organizer: Auristra 2026 &amp; TU 24-Hour Hackathon
              <br />
              Lead Coordinator: Smart India Hackathon (SIH)
              <br />
              Participant: SIH 2025, DATAthon (SRM), XEclave (Xebia)
            </p>
          </div>

          <div className="ts-about-panel">
            <h2 className="ts-heading" style={{ fontSize: "clamp(1.3rem, 2vw, 1.75rem)", marginBottom: "0.75rem" }}>
              Open-Source Activity (43 Public PRs)
            </h2>
            <div style={{ display: "grid", gap: "0.6rem" }}>
              {OPEN_SOURCE_HIGHLIGHTS.map((pr) => (
                <div key={pr.repo} style={{ fontSize: "0.92rem" }}>
                  <strong>{pr.repo}</strong> —{" "}
                  <span style={{ color: "var(--ink-muted)" }}>{pr.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: "3rem", borderTop: "1px solid var(--line)", paddingTop: "2.5rem" }}>
        <Github />
      </div>
    </main>
  );
}

export default About;
