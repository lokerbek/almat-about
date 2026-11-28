import Reveal from "./Reveal";
import WordReveal from "./WordReveal";
import styles from "./About.module.css";

export default function About({ about, t }) {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <h2 id="about-title" className="headline">
          {t.sections.about}
        </h2>

        <WordReveal paragraphs={about.story} className={styles.story} />

        <div className={styles.block}>
          <h3 className="heading-3">{t.sections.interests}</h3>
          <ul className={styles.rows}>
            {about.interests.map((item, i) => (
              <Reveal as="li" key={item.title} className={styles.row} style={{ "--delay": `${i * 80}ms` }}>
                <p className={styles.rowTitle}>{item.title}</p>
                <p className="muted">{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className={styles.block}>
          <h3 className="heading-3">{t.sections.learning}</h3>
          <ul className={styles.todo}>
            {about.learning.map((item, i) => (
              <Reveal as="li" key={item} style={{ "--delay": `${i * 80}ms` }}>
                <span className={styles.box} aria-hidden="true" />
                {item}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
