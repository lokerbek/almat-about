import Reveal from "./Reveal";
import styles from "./Skills.module.css";

export default function Skills({ skills }) {
  return (
    <Reveal as="section" id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title" className="heading-2">Навыки</h2>
        <div className={styles.grid}>
          {skills.map((skill) => (
            <div key={skill.group} className="card">
              <h3 className="heading-3">{skill.group}</h3>
              <ul className="tags">
                {skill.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
