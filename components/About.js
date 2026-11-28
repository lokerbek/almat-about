import Reveal from "./Reveal";
import styles from "./About.module.css";

export default function About({ about }) {
  return (
    <Reveal as="section" id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <h2 id="about-title" className="heading-2">Обо мне</h2>

        <div className={styles.story}>
          {about.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <h3 className="heading-3">Интересы</h3>
        <ul className={styles.interests}>
          {about.interests.map((item) => (
            <li key={item.title} className="card">
              <p className={styles.interestTitle}>{item.title}</p>
              <p className="muted">{item.text}</p>
            </li>
          ))}
        </ul>

        <h3 className="heading-3">Чему хочу научиться</h3>
        <ul className={styles.learning}>
          {about.learning.map((item) => (
            <li key={item}>
              <span className={styles.check} aria-hidden="true">
                [ ]
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
