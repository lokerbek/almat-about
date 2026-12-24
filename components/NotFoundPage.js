import Link from "next/link";
import styles from "./NotFoundPage.module.css";

// 404 в стиле сайта. Язык страницы неизвестен, поэтому подписи на обоих языках.
export default function NotFoundPage() {
  return (
    <main className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <p className={styles.code} aria-hidden="true">
          404
        </p>
        <h1 className={styles.title}>Страница не найдена</h1>
        <p className={styles.sub} lang="en">
          Page not found
        </p>
        <div className={styles.actions}>
          <Link className="btn btn-primary" href="/">
            На главную
          </Link>
          <Link className="btn btn-ghost" href="/en" hrefLang="en" lang="en">
            Home in English
          </Link>
        </div>
      </div>
    </main>
  );
}
