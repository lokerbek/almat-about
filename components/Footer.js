import { altHref } from "@/data/ui";
import styles from "./Footer.module.css";

export default function Footer({ profile, t, subpath }) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span>
          {profile.name} <span className="muted">{profile.handle}</span>
        </span>
        <a href={altHref(t, subpath)} hrefLang={t.switchTo.lang}>
          {t.switchTo.title}
        </a>
      </div>
    </footer>
  );
}
