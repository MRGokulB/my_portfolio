import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export default function Education() {
  return (
    <section className="v5-education section container" aria-labelledby="education-title">
      <div className="section-heading">
        <h2 id="education-title">A foundation to build on.</h2>
        <GraduationCap size={32} strokeWidth={1.3} aria-hidden="true" />
      </div>
      <div className="v5-degree-list">
        {portfolioData.education.degrees.map((degree) => (
          <article key={degree.id} className="v5-degree">
            <p className="v5-degree-period">{degree.period}</p>
            <div>
              <h3>{degree.degree}</h3>
              <p className="v5-degree-institution">{degree.institution}</p>
              <p className="v5-degree-location">{degree.location}</p>
            </div>
            <p className="v5-degree-description">{degree.description}</p>
          </article>
        ))}
      </div>
      <div className="v5-learning">
        <h3>Along the way.</h3>
        <ul>
          {portfolioData.education.additionalLearning.map((course) => (
            <li key={course.title}>
              <span>{course.title}</span>
              <span className="v5-learning-meta">
                <span>{course.platform}</span>
                <time dateTime={course.year}>{course.year}</time>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
