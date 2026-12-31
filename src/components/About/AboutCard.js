import React from "react";
import { CORE_STACK } from "../../data/portfolioData";

function AboutCard() {
  return (
    <div>
      <div className="fd-info-block">
        <h2 className="fd-h3">Background</h2>
        <p className="fd-copy">
          <span translate="no">Akash</span> is an Artificial Intelligence and Data Science undergraduate at Takshashila University in Tamil Nadu focused on fast React applications, interactive Three.js environments, and explainable ML interfaces.
        </p>
      </div>

      <div className="fd-info-block">
        <h2 className="fd-h3">Education and Leadership</h2>
        <ul className="fd-info-list">
          <li>
            <strong>Takshashila University</strong> — B.Tech AI and Data Science (2023–2027), CGPA 7.85 / 10
          </li>
          <li>President, AI and Data Science Department Association</li>
          <li>Organizer, Auristra 2026 Technical Symposium</li>
          <li>Lead Coordinator, Smart India Hackathon internal rounds</li>
        </ul>
      </div>

      <div className="fd-info-block">
        <h2 className="fd-h3">Core Stack and Tools</h2>
        <div className="fd-stack-list" style={{ marginBottom: 0 }}>
          {CORE_STACK.map((tool) => (
            <span key={tool} className="fd-tag" translate="no">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AboutCard;
