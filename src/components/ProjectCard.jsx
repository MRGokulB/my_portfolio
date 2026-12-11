import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { projectGroups } from '../data/projectGroups';
import { portfolioData } from '../data/portfolio';
import { records, projectNumber } from '../data/projectRecords';
import { useCaseLink } from '../hooks/useCaseLink';
import IllustrativePlate from './IllustrativePlate';
import ProjectImage from './ProjectImage';

export default function ProjectCard({ project, index, layoutKey }) {
  const { pathname, search } = useLocation();
  const reduced = useReducedMotion();
  const openCase = useCaseLink();
  const record = records[project.id];
  const query = new URLSearchParams(search);
  query.set('project', record.slug);
  const to = { pathname, search: '?' + query };
  return (
    <motion.article
      className="record-card"
      id={'project-' + project.id}
      layout={reduced ? false : 'position'}
      layoutDependency={layoutKey}
      initial={reduced ? false : { opacity: 0.82, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={
        reduced
          ? { duration: 0 }
          : {
              duration: 0.26,
              delay: Math.min(index, 3) * 0.035,
              ease: [0.16, 1, 0.3, 1],
              layout: { type: 'spring', stiffness: 330, damping: 35 },
            }
      }
    >
      <div className="record-layout">
        <div
          className="record-image"
          data-vt={record.slug}
        >
          {record.plate ? (
            <IllustrativePlate name={record.plate} alt="" />
          ) : (
            <ProjectImage project={project} loading="lazy" />
          )}
        </div>
        <div className="record-copy">
          <div className="record-meta">
            <span>File {projectNumber(project)}</span>
            <span>{projectGroups[project.id]}</span>
          </div>
          <h3>
            <Link
              to={to}
              state={{ inspection: true }}
              className="record-link"
              onClick={(event) => openCase.go(event, record.slug)}
            >
              {record.title}
              <ArrowUpRight size={18} aria-hidden="true" />
              <span className="sr-only"> project record</span>
            </Link>
          </h3>
          <p>{record.result}</p>
          <div className="record-credits">
            {record.role}
            {record.period && ' / ' + record.period}
          </div>
          <ul className="record-stack" aria-label="Technologies">
            {project.tags.slice(0, 3).map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
        <div className="record-edge">
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              Live project<span className="sr-only">, {record.title}</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          ) : (
            <span>Private build</span>
          )}
          {project.githubUrl && project.githubUrl !== portfolioData.personal.social.github && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              Source<span className="sr-only">, {record.title}</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
