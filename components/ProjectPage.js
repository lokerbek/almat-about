import Link from "next/link";
import StatusBadge from "./StatusBadge";
import styles from "./ProjectPage.module.css";

// Страница одного проекта. Блок «Чему научился» скрыт, если список пуст.
export default function ProjectPage({ page, t }) {
  const labels = t.project;

  return (
    <main className={`light ${styles.page}`}>
      <article className="container">
        <Link className={styles.back} href={`${t.path}#projects`}>
          {labels.back}
        </Link>

        <header className={styles.header}>
          <StatusBadge status={page.status} t={t} />
          <h1 className={styles.title}>{page.title}</h1>
          <p className={styles.stack}>
            <span className="sr-only">{labels.stack}: </span>
            {page.stack.join(" / ")}
          </p>
        </header>

        <Block label={labels.task}>
          <p className={styles.lead}>{page.task}</p>
        </Block>

        <Block label={labels.done}>
          <ol className={styles.list}>
            {page.done.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </Block>

        <Block label={labels.result}>
          <p className={styles.lead}>{page.result}</p>
        </Block>

        {page.learned.length > 0 && (
          <Block label={labels.learned}>
            <ul className={styles.list}>
              {page.learned.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Block>
        )}
      </article>
    </main>
  );
}

function Block({ label, children }) {
  return (
    <section className={styles.block}>
      <h2 className={styles.label}>{label}</h2>
      <div>{children}</div>
    </section>
  );
}
