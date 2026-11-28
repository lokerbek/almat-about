import Window from "./Window";
import styles from "./Experience.module.css";

export default function Experience({ experience }) {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <h2 id="experience-title" className="heading">Опыт</h2>
      <ol className={styles.list}>
        {experience.map((job, i) => (
          <li key={job.place}>
            <Window title={job.period} accent={i % 2 ? "pink" : "blue"}>
              <h3 className={styles.place}>{job.place}</h3>
              <p>{job.role}</p>
            </Window>
          </li>
        ))}
      </ol>
    </section>
  );
}
