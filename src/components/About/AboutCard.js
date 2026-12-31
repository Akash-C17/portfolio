import React from "react";

function AboutCard() {
  return (
    <div style={{ marginTop: "1rem" }}>
      <p className="ts-copy" style={{ marginBottom: "1rem" }}>
        I am <strong>Akash</strong>, a B.Tech{" "}
        <strong>Artificial Intelligence &amp; Data Science</strong> undergraduate
        based in Tamil Nadu, India.
      </p>
      <p className="ts-copy" style={{ marginBottom: "1rem" }}>
        I design and build full-stack web products, interactive Three.js interfaces,
        REST APIs, and applied PyTorch systems with reliable SQL/NoSQL data modeling
        and automated GitHub Actions workflows.
      </p>
      <p className="ts-copy">
        I serve as <strong>President of the AI &amp; Data Science Association</strong>,
        maintain <strong>MergeForge (projecthub)</strong>, and contribute actively to
        open-source developer tooling.
      </p>
    </div>
  );
}

export default AboutCard;
