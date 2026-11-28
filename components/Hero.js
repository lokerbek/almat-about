import Window from "./Window";
import styles from "./Hero.module.css";

export default function Hero({ profile }) {
  return (
    <header className={`section ${styles.hero}`}>
      <p className={styles.meta}>
        <span aria-hidden="true" className={styles.star}>✦</span> {profile.location}
      </p>
      <h1 className={styles.name}>{profile.name}</h1>
      <Window title={profile.role} accent="blue" className={styles.card}>
        <p className={styles.tagline}>{profile.tagline}</p>
        <a className="pill" href="#contacts">
          Контакты
        </a>
      </Window>
    </header>
  );
}
