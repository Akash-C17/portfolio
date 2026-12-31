import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import Home2 from "./Home2";
import { AiOutlineArrowRight } from "react-icons/ai";
import { CgFileDocument } from "react-icons/cg";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Container>
          <div className="hero-top-meta">
            <span>AI &amp; DATA SCIENCE • FULL-STACK DEVELOPER</span>
            <span className="meta-right">
              <span style={{ color: "#d4af37" }}>✦</span> OPEN TO COLLABORATION
            </span>
          </div>

          <div className="hero-stage">
            <div className="hero-watermark" aria-hidden="true">
              PORTFOLIO
            </div>

            <Row className="hero-foreground align-items-center g-5">
              <Col lg={7} className="text-start">
                <div className="hero-script-intro">Hello, I’m</div>
                <h1 className="hero-display-name">AKASH</h1>
                <div className="hero-role-line">
                  AI &amp; DATA SCIENCE • FULL-STACK CREATOR
                </div>
                <p className="hero-bio-copy">
                  I design and build clean, user-focused web applications and
                  data-driven backends combining modern interfaces with
                  structured engineering. Passionate about reliable systems,
                  thoughtful typography, and practical AI.
                </p>

                <div className="hero-availability">
                  <span>✦</span> TAMIL NADU, INDIA
                </div>

                <div className="hero-actions">
                  <Button as={Link} to="/project" className="btn-gold-primary">
                    View Projects <AiOutlineArrowRight />
                  </Button>
                  <Button as={Link} to="/resume" className="btn-blue-outline">
                    <CgFileDocument /> Resume
                  </Button>
                </div>
              </Col>

              <Col lg={5} className="hero-editorial-right">
                <div className="royal-emblem-box">
                  <div className="royal-emblem-top">
                    <span>✦ EDITION 2026</span>
                    <span>B.TECH AI &amp; DS</span>
                  </div>
                  <p className="royal-emblem-title">
                    Turning ideas and structured data into refined digital
                    experiences.
                  </p>
                </div>

                <div className="hero-metrics-stack">
                  <div className="hero-metric-item">
                    <div className="hero-metric-num">08+</div>
                    <div className="hero-metric-label">
                      Live Web Apps
                      <br />
                      Deployed
                    </div>
                  </div>
                  <div className="hero-metric-item">
                    <div className="hero-metric-num">40+</div>
                    <div className="hero-metric-label">
                      Open-Source PRs
                      <br />
                      &amp; Hackathons
                    </div>
                  </div>
                  <div className="hero-metric-item">
                    <div className="hero-metric-num">7.85</div>
                    <div className="hero-metric-label">
                      University CGPA
                      <br />
                      Takshashila (2023–27)
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </Container>

      <Home2 />
    </section>
  );
}

export default Home;
