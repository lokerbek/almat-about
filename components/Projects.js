import Window from "./Window";
import styles from "./Projects.module.css";

export default function Projects({ projects }) {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <h2 id="projects-title" className="heading">Проекты</h2>
      <div className={styles.grid}>
        {projects.map((project) => (
          <Window
            key={project.title}
            as="article"
            title={project.title}
            label={project.status}
            accent={project.status === "готово" ? "blue" : "pink"}
          >
            <p className={styles.description}>{project.description}</p>
            <ul className={styles.stack}>
              {project.stack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
            {/* Ссылку показываем, только если в данных настоящий URL, а не заглушка. */}
            {project.link?.startsWith("http") && (
              <a className={`pill ${styles.link}`} href={project.link} target="_blank" rel="noopener noreferrer">
                {project.title}
              </a>
            )}
          </Window>
        ))}
      </div>
    </section>
  );
}
