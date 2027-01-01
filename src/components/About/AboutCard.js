import React from "react";
import { Link } from "react-router-dom";
import { CORE_STACK } from "../../data/portfolioData";

function AboutCard() {
  return (
    <>
      <div className="fd-bento-card fd-bento-span-5">
        <h2 className="fd-h3">Engineering Background</h2>
        <p className="fd-copy">
          <span translate="no">Akash</span> builds fast React and Next.js interfaces paired with Three.js / WebGL scenes and PyTorch computer-vision pipelines. Every project is structured around responsive performance, clear architecture, and real interactive usability.
        </p>
      </div>

      <div className="fd-bento-card fd-bento-span-7">
        <div className="fd-bento-top">
          <h2 className="fd-h3">Core Stack and Tools</h2>
          <span className="fd-count-badge">Click to Filter Builds</span>
        </div>
        <div className="fd-stack-Matrix-items" style={{ marginTop: 12 }}>
          {CORE_STACK.map((tool) => (
            <Link
              key={tool}
              to={`/project?q=${encodeURIComponent(tool)}`}
              className="fd-matrix-btn"
              style={{ textDecoration: "none" }}
              translate="no"
            >
              {tool}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default AboutCard;
