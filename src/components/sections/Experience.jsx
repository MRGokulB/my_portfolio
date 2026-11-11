import { ArrowUpRight, Plus } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const summaries = {
  1: 'React interfaces, AI workflows, and containerized Cloud Run services.',
  5: 'Customer and admin portals, subscriptions, and QR-based daily tracking.',
  3: 'The official college website, from responsive interface to hosting.',
  4: 'Production e-commerce interfaces and client-side data flows.',
  2: 'Role-based access and real-time collaboration for compliance work.',
};
export default function Experience() {
  const experience = [1, 5, 3, 4, 2].map((id) =>
    portfolioData.experience.find((job) => job.id === id)
  );
  return (
    <section className="experience section container" aria-labelledby="experience-title">
      <div className="section-heading">
        <h2 id="experience-title">
          Where the work
          <br />
          has taken me.
        </h2>
        <p className="section-aside">Product engineering and independent client work.</p>
      </div>
      <div className="experience-list">
        {experience.map((job) => (
          <details className="experience-row" key={job.id}>
            <summary>
              <span className="job-period">{job.period}</span>
              <span className="job-heading">
                <strong>{job.company}</strong>
                <span>{summaries[job.id]}</span>
              </span>
              <span className="job-role">{job.position}</span>
              <span className="job-toggle">
                <Plus size={20} aria-hidden="true" />
              </span>
            </summary>
            <div className="job-content">
              <p>{job.description}</p>
              <ul>
                {job.achievements
                  .filter((text) => !text.includes('40%'))
                  .map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
              </ul>
              {job.url && (
                <a className="text-link" href={job.url} target="_blank" rel="noreferrer">
                  Visit website
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
