import Window from "./Window";
import styles from "./About.module.css";

export default function About({ about }) {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <h2 id="about-title" className="heading">Обо мне</h2>
      <div className={styles.grid}>
        <Window title="Учёба" accent="pink" className={styles.wide}>
          <p>{about.study}</p>
        </Window>
        <Window title="Интересы" accent="blue">
          <ul className={styles.list}>
            {about.interests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Window>
        <Window title="Сейчас изучаю" accent="pink">
          <ul className={styles.list}>
            {about.learning.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Window>
      </div>
    </section>
  );
}
