import Link from "next/link";
import { altHref } from "@/data/ui";
import styles from "./Nav.module.css";

// Стеклянная панель сверху: имя, якоря секций главной и страница «Как я сделал» (на широких экранах),
// язык и Telegram. Якоря ведут на главную, поэтому работают и со вложенных страниц.
export default function Nav({ name, contacts, t, subpath }) {
  return (
    <header className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.brand} href={t.path}>
          {name}
        </Link>
        <nav className={styles.links}>
          {t.nav.map((id) => (
            <Link key={id} href={`${t.path}#${id}`}>
              {t.sections[id]}
            </Link>
          ))}
          <Link href={`${t.prefix}/how-i-built`} aria-current={subpath === "/how-i-built" ? "page" : undefined}>
            {t.navHowIBuilt}
          </Link>
        </nav>
        <div className={styles.actions}>
          <a className={styles.lang} href={altHref(t, subpath)} hrefLang={t.switchTo.lang} title={t.switchTo.title}>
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
