import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import projectHub from "../../Assets/Projects/projecthub.png";
import foodMenu3d from "../../Assets/Projects/3d-foodmenu.png";
import textGlyph from "../../Assets/Projects/text-glyph.png";
import nammaDakshin from "../../Assets/Projects/namma-dakshin.png";
import sampleEcom from "../../Assets/Projects/sample-ecom.png";
import travelGuideTn from "../../Assets/Projects/travelguide-tn.png";
import {
  AiOutlineArrowRight,
  AiOutlineSearch,
  AiOutlineBulb,
  AiOutlineEdit,
  AiOutlineCode,
  AiOutlineSend,
  AiOutlineMail,
  AiOutlineEnvironment,
  AiFillGithub,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

const selectedProjects = [
  {
    num: "01",
    title: "MERGEFORGE (PROJECTHUB)",
    sub: "3D OPEN-SOURCE ENGINEERING HUB",
    img: projectHub,
    url: "https://akash-c17.github.io/projecthub/",
  },
  {
    num: "02",
    title: "HEARTH & TABLE 3D",
    sub: "THREE.JS INTERACTIVE MENU",
    img: foodMenu3d,
    url: "https://akash-c17.github.io/3d_foodmenu/",
  },
  {
    num: "03",
    title: "FLOWERYTEXT STUDIO",
    sub: "GENERATIVE TYPOGRAPHY ART",
    img: textGlyph,
    url: "https://akash-c17.github.io/text-glyph/",
  },
  {
    num: "04",
    title: "NAMMA DAKSHIN",
    sub: "RESTAURANT & ORDERING PLATFORM",
    img: nammaDakshin,
    url: "https://akash-c17.github.io/namma-dakshin/",
  },
  {
    num: "05",
    title: "BAZAARKART.IN",
    sub: "E-COMMERCE STOREFRONT",
    img: sampleEcom,
    url: "https://akash-c17.github.io/sample_e-com/",
  },
  {
    num: "06",
    title: "TAMILNADU GUIDE",
    sub: "HERITAGE & TOURISM APP",
    img: travelGuideTn,
    url: "https://akash-c17.github.io/travelguide-tn/",
  },
];

const coreSkills = [
  "Python",
  "SQL",
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Three.js",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "Redis",
  "PyTorch",
  "Tailwind CSS",
  "Docker",
  "GitHub Actions",
  "AWS",
];

function Home2() {
  return (
    <div>
      {/* Selected Projects Editorial Strip */}
      <Container fluid className="editorial-section">
        <Container>
          <div className="editorial-section-bar">
            <h2 className="editorial-heading">
              SELECTED <span>PROJECTS</span>
            </h2>
            <Link to="/project" className="editorial-view-link">
              View All Projects <AiOutlineArrowRight />
            </Link>
          </div>

          <Row className="g-4">
            {selectedProjects.map((p) => (
              <Col lg={4} md={6} key={p.num}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="selected-project-card"
                >
                  <div className="selected-project-thumb">
                    <img src={p.img} alt={p.title} />
                  </div>
                  <div className="selected-project-meta">
                    <div className="selected-project-left">
                      <span className="selected-project-num">{p.num}</span>
                      <div>
                        <div className="selected-project-title">{p.title}</div>
                        <div className="selected-project-sub">{p.sub}</div>
                      </div>
                    </div>
                    <span className="selected-project-arrow">
                      <AiOutlineArrowRight />
                    </span>
                  </div>
                </a>
              </Col>
            ))}
          </Row>
        </Container>
      </Container>

      {/* 3-Column Triptych: Education & Skills | Work Process | Royal Quote */}
      <Container fluid className="editorial-triptych">
        <Container>
          <Row className="g-0">
            <Col lg={5} className="triptych-col">
              <h2 className="editorial-heading" style={{ marginBottom: "24px" }}>
                EDUCATION &amp; <span>SKILLS</span>
              </h2>

              <div className="triptych-sublabel">Education &amp; Leadership</div>
              <div className="edu-item">
                <div>
                  <div className="edu-degree">
                    B.Tech Artificial Intelligence &amp; Data Science
                  </div>
                  <div className="edu-school">
                    Takshashila University, Tindivanam
                  </div>
                </div>
                <div className="edu-year">2023 – 2027</div>
              </div>

              <div className="edu-item" style={{ marginBottom: "28px" }}>
                <div>
                  <div className="edu-degree">
                    President, AI &amp; Data Science Association
                  </div>
                  <div className="edu-school">
                    Auristra 2026 &amp; SIH Lead Coordinator
                  </div>
                </div>
                <div className="edu-year">LEAD</div>
              </div>

              <div className="triptych-sublabel">Core Stack</div>
              <div className="editorial-skill-grid">
                {coreSkills.map((skill) => (
                  <span key={skill} className="editorial-skill-box">
                    {skill}
                  </span>
                ))}
              </div>
            </Col>

            <Col lg={4} className="triptych-col">
              <h2 className="editorial-heading" style={{ marginBottom: "24px" }}>
                WORK <span>PROCESS</span>
              </h2>

              <div className="process-step">
                <div className="process-num">01</div>
                <div className="process-icon">
                  <AiOutlineSearch />
                </div>
                <div>
                  <div className="process-title">Discover</div>
                  <p className="process-desc">
                    Understanding project goals, user journeys, and structured
                    data requirements.
                  </p>
                </div>
              </div>

              <div className="process-step">
                <div className="process-num">02</div>
                <div className="process-icon">
                  <AiOutlineBulb />
                </div>
                <div>
                  <div className="process-title">Architect</div>
                  <p className="process-desc">
                    Designing relational schemas, REST APIs, and clean component
                    hierarchies.
                  </p>
                </div>
              </div>

              <div className="process-step">
                <div className="process-num">03</div>
                <div className="process-icon">
                  <AiOutlineEdit />
                </div>
                <div>
                  <div className="process-title">Interface</div>
                  <p className="process-desc">
                    Crafting responsive, high-contrast UI in React.js and
                    Tailwind CSS.
                  </p>
                </div>
              </div>

              <div className="process-step">
                <div className="process-num">04</div>
                <div className="process-icon">
                  <AiOutlineCode />
                </div>
                <div>
                  <div className="process-title">Engineer</div>
                  <p className="process-desc">
                    Building fast, reliable backends with Python, Node.js,
                    PostgreSQL, and Redis.
                  </p>
                </div>
              </div>

              <div className="process-step">
                <div className="process-num">05</div>
                <div className="process-icon">
                  <AiOutlineSend />
                </div>
                <div>
                  <div className="process-title">Deliver</div>
                  <p className="process-desc">
                    Automating builds and deploying smoothly via GitHub Actions
                    and Vercel.
                  </p>
                </div>
              </div>
            </Col>

            <Col lg={3} className="triptych-col royal-quote-panel">
              <div>
                <div className="royal-quote-mark">“</div>
                <p className="royal-quote-text">
                  Great engineering is not just how clean the interface looks,
                  but how reliably the data and architecture perform beneath it.
                </p>
                <div className="royal-quote-sig">Akash</div>
              </div>

              <div className="royal-quote-footer">
                Let’s build something
                <br />
                impactful together.
                <div style={{ marginTop: "8px", fontSize: "1rem" }}>✦</div>
              </div>
            </Col>
          </Row>
        </Container>
      </Container>

      {/* Let's Work Together / Contact */}
      <Container fluid className="contact-editorial-section">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={4} className="text-start">
              <h2 className="contact-display-title">
                LET’S WORK
                <br />
                <span style={{ color: "#d4af37" }}>TOGETHER</span>
              </h2>
              <p style={{ color: "#9ca3af", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Open for software internships, full-stack engineering roles, and
                AI/Data collaborations.
              </p>
              <a
                href="mailto:cakashpvt@gmail.com"
                className="editorial-view-link"
                style={{ color: "#d4af37", marginTop: "6px" }}
              >
                <AiOutlineArrowRight /> Available for Collaboration
              </a>
            </Col>

            <Col lg={4}>
              <a
                href="mailto:cakashpvt@gmail.com"
                className="contact-list-row"
              >
                <span className="contact-list-icon">
                  <AiOutlineMail />
                </span>
                <span>cakashpvt@gmail.com</span>
              </a>
              <a
                href="https://github.com/Akash-C17"
                target="_blank"
                rel="noreferrer"
                className="contact-list-row"
              >
                <span className="contact-list-icon">
                  <AiFillGithub />
                </span>
                <span>github.com/Akash-C17</span>
              </a>
              <a
                href="https://www.linkedin.com/in/akashcdaeng"
                target="_blank"
                rel="noreferrer"
                className="contact-list-row"
              >
                <span className="contact-list-icon">
                  <FaLinkedinIn />
                </span>
                <span>linkedin.com/in/akashcdaeng</span>
              </a>
              <div className="contact-list-row" style={{ cursor: "default" }}>
                <span className="contact-list-icon">
                  <AiOutlineEnvironment />
                </span>
                <span>Tamil Nadu, India</span>
              </div>
            </Col>

            <Col lg={4}>
              <div className="contact-terminal-card">
                <div className="triptych-sublabel" style={{ marginBottom: "10px" }}>
                  ✦ Direct Inquiry
                </div>
                <div className="contact-terminal-title">
                  ENGINEERING
                  <br />
                  <span>DIGITAL</span>
                  <br />
                  EXPERIENCES
                </div>
                <p
                  style={{
                    color: "#9ca3af",
                    fontSize: "0.84rem",
                    marginBottom: "18px",
                    lineHeight: 1.6,
                  }}
                >
                  Reach out directly via Gmail for project discussions,
                  hackathons, or engineering opportunities.
                </p>
                <a
                  href="mailto:cakashpvt@gmail.com"
                  className="btn btn-gold-primary"
                >
                  Send Email <AiOutlineArrowRight />
                </a>
              </div>
            </Col>
          </Row>
        </Container>
      </Container>
    </div>
  );
}

export default Home2;
