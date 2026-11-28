import Terminal from "./Terminal";
import Stats from "./Stats";
import styles from "./Hero.module.css";

export default function Hero({ profile }) {
  const { hero, contacts } = profile;

  return (
    <header className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.intro}>
            <p className={styles.status}>
              <span className={styles.dot} aria-hidden="true" />
              {profile.status}
            </p>
            <p className={styles.name}>
              {profile.name} <span className="muted">{profile.handle}</span>
            </p>
            <h1 className={styles.title}>{hero.hello}</h1>
            <p className={styles.lead}>{hero.lead}</p>
            <div className={styles.actions}>
              <a className="btn btn-primary" href={contacts.telegram} target="_blank" rel="noopener noreferrer">
                Telegram
              </a>
              <a className="btn btn-secondary" href={contacts.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>
          <Terminal lines={hero.terminal} />
        </div>
        <Stats stats={profile.stats} />
      </div>
    </header>
  );
}
