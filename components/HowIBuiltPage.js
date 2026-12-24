import StepsScene from "./StepsScene";
import Reveal from "./Reveal";
import styles from "./HowIBuiltPage.module.css";

// Страница «Как я сделал этот сайт»: вступление, закреплённые шаги и выводы.
export default function HowIBuiltPage({ data, t }) {
  return (
    <main>
      <header className={`container ${styles.header}`}>
        <h1 className={styles.title}>{data.title}</h1>
        <p className={styles.intro}>{data.intro}</p>
      </header>

      <StepsScene steps={data.steps} />

      <section className="section" aria-labelledby="lessons-title">
        <div className="container">
          <h2 id="lessons-title" className="headline">
            {t.lessons}
          </h2>
          <ul className={styles.lessons}>
            {data.lessons.map((lesson, i) => (
              <Reveal as="li" key={lesson} style={{ "--delay": `${i * 80}ms` }}>
                {lesson}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
