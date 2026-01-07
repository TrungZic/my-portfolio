// src/components/ProjectCard.jsx - Sub-component cho project item
import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

const ProjectCard = ({ project }) => {
  return (
    <a href={project.github} target="_blank" rel="noreferrer" className="project-card">
      <div className="project-image">{project.image}</div>
      <div className="p-5">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-links">
          <span className="project-link"><Github size={16} /> Xem GitHub</span>
          {project.demo !== '#' && (
            <a href={project.demo} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="project-link demo">
              <ExternalLink size={16} /> Demo
            </a>
          )}
        </div>
      </div>
    </a>
  );
};

export default ProjectCard;
