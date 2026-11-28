import Reveal from "./Reveal";
import styles from "./Projects.module.css";

export default function Projects({ projects, t }) {
  return (
    <section id="projects" className={`section light ${styles.section}`} aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title" className="headline">
          {t.sections.projects}
        </h2>
        <div className={styles.grid}>
          {projects.map((project, i) => (
            <Reveal
              as="article"
              key={project.title}
              className={`${styles.tile} ${i === 0 ? styles.featured : ""}`}
              style={{ "--delay": `${i * 80}ms` }}
            >
              <div className={styles.head}>
                <span className={`${styles.status} ${project.status === t.statusDone ? styles.done : styles.progress}`}>
                  {project.status}
                </span>
                <h3 className={styles.title}>{project.title}</h3>
              </div>
              <div className={styles.body}>
                <p className={styles.description}>{project.description}</p>
                <p className={styles.stack}>{project.stack.join(" / ")}</p>
                {project.link && (
                  <a className={styles.link} href={project.link} target="_blank" rel="noopener noreferrer">
                    {project.link.replace(/^https?:\/\//, "")}
                    <span className={styles.arrow} aria-hidden="true">
                      ↗
                    </span>
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
