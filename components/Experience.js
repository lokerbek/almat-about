import Reveal from "./Reveal";
import styles from "./Experience.module.css";

export default function Experience({ experience, t }) {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <h2 id="experience-title" className="headline">
          {t.sections.experience}
        </h2>
        <ol className={styles.list}>
          {experience.map((job, i) => (
            <Reveal as="li" key={job.place} className={styles.row} style={{ "--delay": `${i * 80}ms` }}>
              <p className={styles.period}>{job.period}</p>
              <div>
                <h3 className={styles.place}>{job.place}</h3>
                <p className={styles.role}>{job.role}</p>
              </div>
              <p className={styles.note}>{job.note}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
