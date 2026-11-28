import Nav from "./Nav";
import Hero from "./Hero";
import About from "./About";
import Process from "./Process";
import Projects from "./Projects";
import Skills from "./Skills";
import Experience from "./Experience";
import Contacts from "./Contacts";
import styles from "./Landing.module.css";

// Вся страница целиком. Одна и та же разметка для / и /en, меняются только данные и подписи.
export default function Landing({ profile, t }) {
  return (
    <>
      <Nav name={profile.name} contacts={profile.contacts} t={t} />
      <Hero profile={profile} />
      <main>
        <About about={profile.about} t={t} />
        <Process process={profile.process} t={t} />
        <Projects projects={profile.projects} t={t} />
        <Skills skills={profile.skills} t={t} />
        <Experience experience={profile.experience} t={t} />
        <Contacts contacts={profile.contacts} t={t} />
      </main>
      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <span>
            {profile.name} <span className="muted">{profile.handle}</span>
          </span>
          <a href={t.switchTo.href} hrefLang={t.switchTo.href === "/en" ? "en" : "ru"} title={t.switchTo.title}>
            {t.switchTo.title}
          </a>
        </div>
      </footer>
    </>
  );
}
