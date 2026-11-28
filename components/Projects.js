import Reveal from "./Reveal";
import styles from "./Projects.module.css";

export default function Projects({ projects }) {
  return (
    <Reveal as="section" id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title" className="heading-2">Проекты</h2>
        <div className={styles.grid}>
          {projects.map((project) => (
            <article key={project.title} className={`card ${styles.project}`}>
              <div className={styles.head}>
                <h3 className={styles.title}>{project.title}</h3>
                <span className={`${styles.status} ${project.status === "готово" ? styles.done : styles.progress}`}>
                  {project.status}
                </span>
              </div>
              <p className={`muted ${styles.description}`}>{project.description}</p>
              <ul className="tags">
                {project.stack.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
              {project.link && (
                <a className={styles.link} href={project.link} target="_blank" rel="noopener noreferrer">
                  {project.link.replace(/^https?:\/\//, "")} <span aria-hidden="true">↗</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
