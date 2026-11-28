import Shell from "./Shell";
import Hero from "./Hero";
import About from "./About";
import Process from "./Process";
import Projects from "./Projects";
import Skills from "./Skills";
import Experience from "./Experience";
import Contacts from "./Contacts";

// Главная целиком. Одна и та же разметка для / и /en, меняются только данные и подписи.
export default function Landing({ profile, pages, t }) {
  return (
    <Shell profile={profile} t={t}>
      <Hero profile={profile} />
      <main>
        <About about={profile.about} t={t} />
        <Process process={profile.process} t={t} />
        <Projects projects={profile.projects} pages={pages} t={t} />
        <Skills skills={profile.skills} t={t} />
        <Experience experience={profile.experience} t={t} />
        <Contacts contacts={profile.contacts} t={t} />
      </main>
    </Shell>
  );
}
