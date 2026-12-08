import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import ProjectCard from '../ProjectCard';

const selected = [1, 7, 9, 10].map((id) =>
  portfolioData.projects.find((project) => project.id === id)
);

export default function Projects() {
  return (
    <section id="projects" className="poster-wall">
      <div className="container">
        <header className="wall-heading">
          <h2>
            Selected <span className="title-line">work.</span>
          </h2>
          <Link to="/works">
            Full index ({portfolioData.projects.length}){' '}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </header>
        <div className="poster-spreads">
          {selected.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
