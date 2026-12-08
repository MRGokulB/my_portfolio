import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { records } from '../../data/projectRecords';

export default function Introduction() {
  const record = records[11];
  const plate = import.meta.env.BASE_URL + 'assets/plates/registration';
  return (
    <section className="production-feature">
      <div className="container production-spread">
        <figure className="production-figure">
          <img
            src={plate + '-1168.webp'}
            srcSet={plate + '-640.webp 640w, ' + plate + '-1168.webp 1168w'}
            sizes="(max-width: 740px) 100vw, 48vw"
            width="1168"
            height="880"
            loading="lazy"
            decoding="async"
            alt="Illustration of four document registration plates aligned on metal guide pins."
          />
          <figcaption>
            Proposal Capture Engine <span>Editorial illustration</span>
          </figcaption>
        </figure>
        <div className="production-copy">
          <h2>
            Inside the
            <br />
            <span className="title-line">pipeline.</span>
          </h2>
          <p>
            At Enclavia I built a capture desk that turns a solicitation into a checked proposal.
            Follow the document through four stages.
          </p>
          <ol className="pipeline-index">
            {record.steps.map(([key, label, input, output], i) => (
              <li key={key}>
                <Link state={{ inspection: true }} to={'/?project=' + record.slug + '&step=' + key}>
                  <span className="pipeline-number">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <strong>{label}</strong>
                    <small>
                      {input} to {output.toLowerCase()}
                    </small>
                  </span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
