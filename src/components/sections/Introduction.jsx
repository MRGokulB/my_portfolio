import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { records } from '../../data/projectRecords';

export default function Introduction() {
  const record = records[11];
  return (
    <section className="build-note container">
      <div className="note-intro">
        <h2>
          From solicitation
          <br />
          to compiled PDF.
        </h2>
        <p>
          At Enclavia I built a capture desk that reads requirements, retrieves supporting material
          and compiles a proposal. Each stage has a different job.
        </p>
      </div>
      <div className="note-steps">
        {record.steps.map(([key, label, input, output], i) => (
          <Link
            key={key}
            state={{ inspection: true }}
            to={'/?project=' + record.slug + '&step=' + key}
          >
            <span className="note-count">{String(i + 1).padStart(2, '0')}</span>
            <span>
              <strong>{label}</strong>
              <small>
                {input} to {output.toLowerCase()}
              </small>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
