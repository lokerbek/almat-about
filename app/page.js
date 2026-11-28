import { profile } from "@/data/profile";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contacts from "@/components/Contacts";

export default function Home() {
  return (
    <main className="page">
      <Hero profile={profile} />
      <About about={profile.about} />
      <Skills skills={profile.skills} />
      <Projects projects={profile.projects} />
      <Experience experience={profile.experience} />
      <Contacts contacts={profile.contacts} />
    </main>
  );
}
