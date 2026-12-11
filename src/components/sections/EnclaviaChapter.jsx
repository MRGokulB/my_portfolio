import { portfolioData } from '../../data/portfolio';

const job = portfolioData.experience.find((item) => item.id === 1);
// Each note restates one Enclavia achievement from portfolio.js, tagged with
// the layer it belongs to so the colours keep one meaning across the site.
const notes = [
  ['Capture desk', 'intelligence', job.achievements[0]],
  ['LLM gateway', 'intelligence', job.achievements[3]],
  ['Lead intelligence agent', 'intelligence', job.achievements[2]],
  ['Delivery', 'infrastructure', job.achievements[1]],
  ['Documentation', null, job.achievements[4]],
];

export default function EnclaviaChapter() {
  const base = import.meta.env.BASE_URL;
  return (
    <section className="enclavia-chapter" aria-labelledby="enclavia-title">
      <div className="container section enclavia-inner">
        <div className="enclavia-head">
          <h2 id="enclavia-title">What I built at Enclavia.</h2>
          <p>
            {job.position}, {job.period.replace('–', 'to')}. {job.description}
          </p>
        </div>
        <div className="enclavia-grid">
          <figure className="enclavia-shot">
            <img
              src={base + 'assets/enclavia-home.jpg'}
              width="1440"
              height="900"
              loading="lazy"
              decoding="async"
              alt="Enclavia.ai home page: “Your Data. Your AI. Your Way.” with Book a Demo and Explore Platform buttons."
            />
            <figcaption>
              Enclavia.ai home page, captured from the live site.{' '}
              <a href={job.url} target="_blank" rel="noreferrer">
                Visit enclavia.ai<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </figcaption>
          </figure>
          <ul className="enclavia-notes">
            {notes.map(([title, layer, text]) => (
              <li key={title}>
                <span className={'note-layer' + (layer ? ' layer-' + layer : '')}>
                  {layer ? layer[0].toUpperCase() + layer.slice(1) : 'Team'}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
