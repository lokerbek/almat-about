import Window from "./Window";
import styles from "./Skills.module.css";

export default function Skills({ skills }) {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <h2 id="skills-title" className="heading">Навыки</h2>
      <div className={styles.grid}>
        {skills.map((skill, i) => (
          <Window key={skill.group} title={skill.group} accent={i % 2 ? "blue" : "pink"}>
            <ul className={styles.chips}>
              {skill.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </Window>
        ))}
      </div>
    </section>
  );
}
