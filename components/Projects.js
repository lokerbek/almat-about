import Link from "next/link";
import Reveal from "./Reveal";
import StatusBadge from "./StatusBadge";
import styles from "./Projects.module.css";

// Карточка ведёт на страницу проекта. Проект и страница связаны по названию.
export default function Projects({ projects, pages, t }) {
  return (
    <section id="projects" className={`section light ${styles.section}`} aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title" className="headline">
          {t.sections.projects}
        </h2>
        <div className={styles.grid}>
          {projects.map((project, i) => {
            const slug = pages.find((page) => page.title === project.title)?.slug;
            return (
              <Reveal
                as="article"
                key={project.title}
                className={`${styles.tile} ${i === 0 ? styles.featured : ""}`}
                style={{ "--delay": `${i * 80}ms` }}
              >
                <div className={styles.head}>
                  <StatusBadge status={project.status} t={t} />
                  <h3 className={styles.title}>
                    {slug ? (
                      <Link className={styles.cover} href={`${t.prefix}/projects/${slug}`}>
                        {project.title}
                      </Link>
                    ) : (
                      project.title
                    )}
                  </h3>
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
                  {slug && (
                    <span className={styles.more} aria-hidden="true">
                      {t.project.open} <span className={styles.arrow}>→</span>
                    </span>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
