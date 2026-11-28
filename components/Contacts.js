import Reveal from "./Reveal";
import styles from "./Contacts.module.css";

export default function Contacts({ contacts }) {
  return (
    <Reveal as="section" id="contacts" className="section" aria-labelledby="contacts-title">
      <div className="container">
        <div className={`card ${styles.panel}`}>
          <h2 id="contacts-title" className="heading-2">Контакты</h2>
          <p className={styles.cta}>{contacts.cta}</p>
          <div className={styles.actions}>
            <a className="btn btn-primary" href={contacts.telegram} target="_blank" rel="noopener noreferrer">
              Telegram
            </a>
            <a className="btn btn-secondary" href={contacts.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
          <a className={styles.email} href={`mailto:${contacts.email}`}>
            {contacts.email}
          </a>
        </div>
      </div>
    </Reveal>
  );
}
