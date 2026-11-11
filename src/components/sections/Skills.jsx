import { Braces, Database, Workflow, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../../data/portfolio';

const capabilityNotes = [
  {
    icon: Braces,
    title: 'Interfaces',
    text: 'Components, interaction, and the browser. The part people use.',
  },
  {
    icon: Database,
    title: 'Services & cloud',
    text: 'APIs, persistent data, containers, and the path to deployment.',
  },
  {
    icon: Workflow,
    title: 'AI workflows',
    text: 'Retrieval, structured outputs, and background jobs with a useful purpose.',
  },
];

export default function Skills({ showAboutLink = true }) {
  return (
    <section className="v5-capabilities section container" aria-labelledby="capabilities-title">
      <div className="section-heading">
        <h2 id="capabilities-title">The tools behind the work.</h2>
        {showAboutLink && (
          <Link className="text-link" to="/about">
            A bit about me <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        )}
      </div>
      <div className="v5-capability-list">
        {portfolioData.skills.map((category, index) => {
          const { icon: Icon, title, text } = capabilityNotes[index];
          return (
            <article key={category.category} className="v5-capability-row">
              <div className="v5-capability-heading">
                <Icon size={27} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
              </div>
              <p>{text}</p>
              <ul aria-label={`${category.category} tools`}>
                {category.items.map((skill) => (
                  <li key={skill.name}>{skill.name}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
