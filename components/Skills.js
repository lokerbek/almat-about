import Reveal from "./Reveal";
import styles from "./Skills.module.css";

// Навыки как страница характеристик: группа мелко, сами навыки крупным текстом.
export default function Skills({ skills, t }) {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title" className="headline">
          {t.sections.skills}
        </h2>
        <div className={styles.grid}>
          {skills.map((skill, i) => (
            <Reveal key={skill.group} className={styles.column} style={{ "--delay": `${i * 80}ms` }}>
              <h3 className={styles.group}>{skill.group}</h3>
              <ul className={styles.items}>
                {skill.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
