import React from "react";

function ProjectCards(props) {
  return (
    <article className="ts-project-item">
      <div className="ts-plate">
        <img src={props.imgPath} alt={props.title} />
      </div>
      <h2 className="ts-project-item-title">{props.title}</h2>
      <div className="ts-project-item-stack">
        {props.tags ? props.tags.join(" · ") : ""}
      </div>
      <p className="ts-project-item-desc">{props.description}</p>
      <div className="ts-index-actions">
        <a
          href={props.ghLink}
          target="_blank"
          rel="noreferrer"
          className="ts-btn ts-btn-ghost"
        >
          GitHub Source
        </a>
        {!props.isBlog && props.demoLink && (
          <a
            href={props.demoLink}
            target="_blank"
            rel="noreferrer"
            className="ts-btn"
          >
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCards;
