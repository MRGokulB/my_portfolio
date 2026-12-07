import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import ProjectCard from '../ProjectCard';
import ProjectFolioFolder from '../visuals/ProjectFolioFolder';
import ProjectDetailModal from '../ProjectDetailModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const flagship = portfolioData.projects.find((project) => project.id === 1);

  return (
    <section id="projects" className="selected-work">
      <div className="container section">
        <div className="section-heading">
          <h2>
            Different problems.
            <br />
            Built all the way through.
          </h2>
          <p className="section-aside">
            A closer look at the interfaces, intelligence, and infrastructure I’ve shipped.
          </p>
        </div>
        {flagship && (
          <div className="project-spotlight">
            <ProjectCard project={flagship} featured />
          </div>
        )}
        <div className="folio-section-wrap">
          <div className="folio-section-intro">
            <div>
              <h3>Explore the complete build archive</h3>
              <p>
                Switch between AI systems, interactive web, and full stack volumes. Open any plate
                for architecture details.
              </p>
            </div>
          </div>
          <ProjectFolioFolder
            onSelectProject={setSelectedProject}
            surface="field"
            autoOpen
          />
        </div>
        <div className="work-footer">
          <span>Platforms, experiments, and a few things closer to home.</span>
          <Link to="/works" className="button button-light">
            Explore all {portfolioData.projects.length} projects
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
