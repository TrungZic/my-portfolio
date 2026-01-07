import React from 'react';
import { PROJECTS } from '../constants/data';
import ProjectCard from './ProjectCard';
import '../styles/Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="projects-wrapper">
      <div className="container">
        <h2 className="text-4xl font-bold mb-8 text-center">Dự án tiêu biểu</h2>
        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;