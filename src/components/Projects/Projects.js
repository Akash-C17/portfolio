import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import nammaDakshin from "../../Assets/Projects/namma-dakshin.png";
import sampleEcom from "../../Assets/Projects/sample-ecom.png";
import travelGuideTn from "../../Assets/Projects/travelguide-tn.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading">
          SELECTED <strong className="purple">PROJECTS</strong>
        </h1>
        <p className="project-subheading">
          Live web applications designed, engineered, and deployed on GitHub Pages.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col lg={4} md={6} className="project-card">
            <ProjectCard
              index="01"
              imgPath={nammaDakshin}
              isBlog={false}
              title="Namma Dakshin"
              tags={["React 18", "Tailwind CSS", "React Router"]}
              description="South Indian restaurant ordering, table reservation, and culinary showcase app featuring an 18-dish curated menu across 7 categories, interactive order tray with promo codes & GST calculation, and wallet top-up."
              ghLink="https://github.com/Akash-C17/namma-dakshin"
              demoLink="https://akash-c17.github.io/namma-dakshin/"
            />
          </Col>

          <Col lg={4} md={6} className="project-card">
            <ProjectCard
              index="02"
              imgPath={sampleEcom}
              isBlog={false}
              title="BazaarKart.in"
              tags={["HTML5", "CSS3", "JavaScript ES6+"]}
              description="Responsive, zero-dependency Indian e-commerce storefront featuring INR (₹) pricing, 6-digit Indian pincode delivery verification, language switching, persistent cart/wishlist drawers, and simulated UPI/RuPay/COD checkout."
              ghLink="https://github.com/Akash-C17/sample_e-com"
              demoLink="https://akash-c17.github.io/sample_e-com/"
            />
          </Col>

          <Col lg={4} md={6} className="project-card">
            <ProjectCard
              index="03"
              imgPath={travelGuideTn}
              isBlog={false}
              title="TamilNadu Guide"
              tags={["React 18", "Bootstrap 5", "Tourism UI"]}
              description="Regional heritage and tour-guiding platform showcasing sacred Dravidian temples, UNESCO World Heritage monuments, and coastal & literary memorials across Tamil Nadu with visiting hours, season guides, and curated tours."
              ghLink="https://github.com/Akash-C17/travelguide-tn"
              demoLink="https://akash-c17.github.io/travelguide-tn/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
