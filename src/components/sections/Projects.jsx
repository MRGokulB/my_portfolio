import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import ProjectCard from '../ProjectCard';

const selected = [1, 7, 9, 10].map((id) => portfolioData.projects.find((p) => p.id === id));

export default function Projects() {
  return (
    <section id="projects" className="highlights">
      <div className="section container">
        <div className="ledger-heading">
          <h2>Selected work</h2>
          <Link to="/works" className="text-link">
            All {portfolioData.projects.length} projects{' '}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="record-grid">
          {selected.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
