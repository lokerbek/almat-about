import Reveal from "./Reveal";
import styles from "./Process.module.css";

export default function Process({ process }) {
  return (
    <Reveal as="section" id="process" className="section" aria-labelledby="process-title">
      <div className="container">
        <h2 id="process-title" className="heading-2">Как я сделал эту страницу</h2>
        <ol className={styles.steps}>
          {process.map((item) => (
            <li key={item.step} className="card">
              <span className={styles.step}>{item.step}</span>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}
