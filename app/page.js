import { profile } from "@/data/profile";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contacts from "@/components/Contacts";

export default function Home() {
  return (
    <>
      <Hero profile={profile} />
      <main>
        <About about={profile.about} />
        <Process process={profile.process} />
        <Projects projects={profile.projects} />
        <Skills skills={profile.skills} />
        <Experience experience={profile.experience} />
        <Contacts contacts={profile.contacts} />
      </main>
    </>
  );
}
