import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import Reveal from '../motion/Reveal';
import ProjectCard from '../ProjectCard';

const selected = [9, 10, 1, 7].map((id) => portfolioData.projects.find((p) => p.id === id));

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
          {selected.map((project, index) => (
            <Reveal key={project.id} delay={(index % 2) * 0.045}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
