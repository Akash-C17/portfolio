import React from "react";
import Card from "react-bootstrap/Card";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <p style={{ lineHeight: 1.75, color: "#cbd5e1", marginBottom: "16px" }}>
          I’m <span className="purple fw-semibold">Akash</span>, a B.Tech{" "}
          <span className="purple fw-semibold">
            Artificial Intelligence &amp; Data Science
          </span>{" "}
          undergraduate based in{" "}
          <span className="purple fw-semibold">Tamil Nadu, India</span>.
        </p>
        <p style={{ lineHeight: 1.75, color: "#cbd5e1", marginBottom: "16px" }}>
          I enjoy designing and shipping end-to-end web products, REST APIs, and
          data-driven systems—combining clean frontend engineering with solid
          SQL/NoSQL data modeling and automated CI/CD workflows.
        </p>
        <p style={{ lineHeight: 1.75, color: "#cbd5e1", marginBottom: "16px" }}>
          Beyond coursework, I serve as{" "}
          <span className="purple fw-semibold">
            President of the AI &amp; Data Science Association
          </span>{" "}
          and help organize national hackathons and technical symposiums.
        </p>
        <footer className="blockquote-footer" style={{ marginTop: "12px" }}>
          Focused on building software that turns data and design into real impact.
        </footer>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
