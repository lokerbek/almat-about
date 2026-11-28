import styles from "./Nav.module.css";

// Стеклянная панель сверху: имя, якоря секций (на широких экранах), язык и Telegram.
export default function Nav({ name, contacts, t }) {
  return (
    <header className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.brand} href="#top">
          {name}
        </a>
        <nav className={styles.links} aria-label={t.sections.about}>
          {t.nav.map((id) => (
            <a key={id} href={`#${id}`}>
              {t.sections[id]}
            </a>
          ))}
        </nav>
        <div className={styles.actions}>
          <a
            className={styles.lang}
            href={t.switchTo.href}
            hrefLang={t.switchTo.href === "/en" ? "en" : "ru"}
            title={t.switchTo.title}
          >
            {t.switchTo.label}
          </a>
          <a className={styles.cta} href={contacts.telegram} target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
        </div>
      </div>
    </header>
  );
}
