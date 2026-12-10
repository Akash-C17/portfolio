import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";

function ProjectCards(props) {
  return (
    <Card className="project-card-view">
      <div className="project-img-wrapper">
        <Card.Img variant="top" src={props.imgPath} alt={props.title} />
      </div>
      <Card.Body className="project-card-body">
        {props.index && (
          <div className="project-card-index">{props.index}</div>
        )}
        <Card.Title className="project-card-title">{props.title}</Card.Title>
        {props.tags && props.tags.length > 0 && (
          <div className="project-tags">
            {props.tags.map((tag) => (
              <span key={tag} className="project-tag">
                {tag}
              </span>
            ))}
          </div>
        )}
        <Card.Text className="project-card-desc">
          {props.description}
        </Card.Text>
        <div className="project-card-actions">
          <Button
            variant="primary"
            href={props.ghLink}
            target="_blank"
            rel="noreferrer"
          >
            <BsGithub />
            Source
          </Button>
          {!props.isBlog && props.demoLink && (
            <Button
              className="btn-demo"
              href={props.demoLink}
              target="_blank"
              rel="noreferrer"
            >
              <CgWebsite />
              Live Demo
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;
