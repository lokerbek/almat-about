import Terminal from "./Terminal";
import Stats from "./Stats";
import styles from "./Hero.module.css";

export default function Hero({ profile }) {
  const { hero, contacts } = profile;

  return (
    <header id="top" className={styles.hero}>
      <div className={`container ${styles.intro}`}>
        <p className={styles.status} style={{ "--i": 0 }}>
          <span className={styles.dot} aria-hidden="true" />
          {profile.status}
        </p>
        <p className={styles.name} style={{ "--i": 1 }}>
          {profile.name} <span className="muted">{profile.handle}</span>
        </p>
        <p className={styles.role} style={{ "--i": 1 }}>
          {profile.role}
        </p>
        <h1 className={styles.title} style={{ "--i": 2 }}>
          {hero.hello}
        </h1>
        <p className={styles.lead} style={{ "--i": 3 }}>
          {hero.lead}
        </p>
        <div className={styles.actions} style={{ "--i": 4 }}>
          <a className="btn btn-primary" href={contacts.telegram} target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
          <a className="btn btn-ghost" href={contacts.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>

      <div className={`container ${styles.stage}`}>
        <div className={styles.halo} aria-hidden="true" />
        <div className={styles.frame}>
          <Terminal lines={hero.terminal} />
        </div>
      </div>

      <div className="container">
        <Stats stats={profile.stats} />
      </div>
    </header>
  );
}
