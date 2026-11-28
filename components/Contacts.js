import Window from "./Window";
import styles from "./Contacts.module.css";

export default function Contacts({ contacts }) {
  return (
    <section id="contacts" className="section" aria-labelledby="contacts-title">
      <h2 id="contacts-title" className="heading">
        Контакты <span aria-hidden="true">✦</span>
      </h2>
      <Window accent="pink" className={styles.card}>
        <p className={styles.email}>
          <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
        </p>
        <ul className={styles.links}>
          <li>
            <a className="pill" href={`mailto:${contacts.email}`}>
              Email
            </a>
          </li>
          <li>
            <a className="pill" href={contacts.telegram} target="_blank" rel="noopener noreferrer">
              Telegram
            </a>
          </li>
          <li>
            <a className="pill" href={contacts.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
        </ul>
      </Window>
    </section>
  );
}
