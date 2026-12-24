import Reveal from "./Reveal";
import styles from "./Contacts.module.css";

// Финал страницы: большой призыв написать, свечение за ним и те же кнопки, что в hero.
export default function Contacts({ contacts, t }) {
  return (
    <section id="contacts" className={`section ${styles.section}`} aria-labelledby="contacts-title">
      <div className={styles.glow} aria-hidden="true" />
      <Reveal className={`container ${styles.inner}`}>
        <h2 id="contacts-title" className={styles.label}>
          {t.sections.contacts}
        </h2>
        <p className={styles.cta}>{contacts.cta}</p>
        <div className={styles.actions}>
          <a className="btn btn-primary" href={contacts.telegram} target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
          <a className="btn btn-ghost" href={contacts.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
        <a className={styles.email} href={`mailto:${contacts.email}`}>
          {contacts.email}
        </a>
      </Reveal>
    </section>
  );
}
