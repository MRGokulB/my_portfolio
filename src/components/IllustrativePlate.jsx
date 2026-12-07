import { plateSources } from '../data/caseFiles';

// Clearly labelled so nobody mistakes the still life for a product screenshot.
export default function IllustrativePlate({ name, sizes = '(max-width: 760px) 100vw, 50vw', eager = false }) {
  const { src, srcSet } = plateSources(name);
  return (
    <figure className="illustrative-plate">
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt=""
        width="1600"
        height="1194"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
      <figcaption>[Illustrative plate · private system, no public screenshots]</figcaption>
    </figure>
  );
}
