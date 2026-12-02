import { ArrowUpRight, Plus } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export default function ExperienceLedger() {
  const experience = [...portfolioData.experience].sort((a, b) => {
    const order = [1, 5, 3, 4, 2];
    return order.indexOf(a.id) - order.indexOf(b.id);
  });

  return (
    <section className="ledger-section" aria-labelledby="experience-ledger-title">
      <div className="container">
        <div className="ledger-heading">
          <h2 id="experience-ledger-title">Where I’ve been building.</h2>
          <p>Production product teams, autonomous AI systems, and shipped client platforms.</p>
        </div>

        <div className="ledger-list">
          {experience.map((job) => (
            <details className="ledger-row" key={job.id}>
              <summary>
                <span className="ledger-period num">{job.period}</span>
                <span className="ledger-role">
                  <strong>{job.company}</strong>
                  <span>{job.position}</span>
                </span>
                <span className="ledger-toggle" aria-hidden="true">
                  <Plus size={18} />
                </span>
              </summary>
              <div className="ledger-content">
                <p>{job.description}</p>
                <ul>
                  {job.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
                {job.url && (
                  <a className="ledger-link" href={job.url} target="_blank" rel="noreferrer">
                    <span>Visit {job.company}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
