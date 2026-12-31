import React from "react";
import { Link } from "react-router-dom";
import PlatformIcons from "./platformIcons";
import "../styles/projectCard.css";

const ProjectCard = ({ project }) => {
  const ico = project.icon;

  return (
    <div className="project-card">
        <div className="project-heading">
          <img
            src={ico}
            alt={`${project.projectName} Icon`}
            className="project-icon"
          />
          <div className="project-meta">
            <h3 className="project-name">{project.projectName}</h3>
            <div className="platform-badge">
              <PlatformIcons platform={project.platform} />
            </div>
          </div>
        </div>
        <div className="project-details">
          <p className="project-description">{project.description}</p>
          <div className="project-links">
            <button className="project-button">
              <Link
                to={`/project-details/${project.projectName}`}
                className="project-link"
              >
                View Details
              </Link>
            </button>
          </div>
        </div>
    </div>
  );
};

export default ProjectCard;
