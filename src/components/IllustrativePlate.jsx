export default function IllustrativePlate({ name }) {
  const base = import.meta.env.BASE_URL + 'assets/plates/' + name;
  return (
    <img
      src={base + '.webp'}
      srcSet={base + '-800.webp 800w, ' + base + '.webp 1600w'}
      sizes="(max-width: 760px) 100vw, 50vw"
      alt=""
      width="1600"
      height="1194"
      loading="lazy"
      decoding="async"
    />
  );
}
