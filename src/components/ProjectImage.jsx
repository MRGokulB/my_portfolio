export default function ProjectImage({ project, platform = false, alt = '', ...props }) {
  return (
    <picture>
      {project.mobileImage && (
        <source media="(max-width: 600px)" srcSet={project.mobileImage} width="390" height="844" />
      )}
      <img
        src={platform ? import.meta.env.BASE_URL + 'assets/enclavia-platform.jpg' : project.image}
        alt={alt}
        width={project.mobileImage ? 1440 : 1280}
        height="900"
        decoding="async"
        {...props}
      />
    </picture>
  );
}
