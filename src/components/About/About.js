import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import Toolstack from "./Toolstack";
import { FaGraduationCap, FaTrophy } from "react-icons/fa";

function About() {
  return (
    <Container fluid className="about-section">
      <Container>
        <Row className="g-4 align-items-stretch" style={{ paddingBottom: "40px" }}>
          <Col lg={7}>
            <h1 className="project-heading" style={{ textAlign: "left", marginBottom: "18px" }}>
              ABOUT <strong className="purple">AKASH</strong>
            </h1>
            <Aboutcard />
          </Col>
          <Col lg={5} className="d-flex flex-column justify-content-center">
            <div className="focus-card" style={{ marginTop: "48px" }}>
              <div className="focus-card-title">
                <FaGraduationCap /> Education
              </div>
              <p className="focus-card-desc" style={{ color: "#e2e8f0" }}>
                <strong>Takshashila University, Tindivanam</strong> (2023–2027)
                <br />
                B.Tech in Artificial Intelligence &amp; Data Science • CGPA: 7.85/10
              </p>
            </div>
            <div className="focus-card">
              <div className="focus-card-title">
                <FaTrophy /> Leadership, Open Source &amp; Hackathons
              </div>
              <p className="focus-card-desc" style={{ color: "#e2e8f0" }}>
                • President, AI &amp; Data Science Association
                <br />
                • Maintainer: MergeForge (`projecthub`) &amp; 40+ Public Open-Source PRs
                <br />
                • Organizer: Auristra 2026 &amp; TU 24-Hour Hackathon • Lead Coordinator: SIH
                <br />
                • Participant: SIH 2025, DATAthon (SRM), XEclave (Xebia)
              </p>
            </div>
          </Col>
        </Row>

        <h2 className="project-heading">
          TECHNICAL <strong className="purple">SKILLSET</strong>
        </h2>
        <Techstack />

        <h2 className="project-heading">
          TOOLS &amp; <strong className="purple">PLATFORMS</strong>
        </h2>
        <Toolstack />

        <Github />
      </Container>
    </Container>
  );
}

export default About;
