import Reveal from "./Reveal";
import styles from "./Experience.module.css";

export default function Experience({ experience }) {
  return (
    <Reveal as="section" id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <h2 id="experience-title" className="heading-2">Опыт</h2>
        <ol className={styles.list}>
          {experience.map((job) => (
            <li key={job.place} className="card">
              <p className={styles.period}>{job.period}</p>
              <h3 className={styles.place}>{job.place}</h3>
              <p className={styles.role}>{job.role}</p>
              <p className="muted">{job.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}
