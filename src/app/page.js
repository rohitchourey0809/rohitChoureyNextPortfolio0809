import Projects from "@/components/Projects";
import WorkExperience from "@/components/WorkExperience";
import Skills from "@/components/Skills";
import Profile from "@/components/Profile";
import Contact from "@/components/ContactForm";
import GitHub from "@/components/Github";
import About from "./about/page";

export default function Home() {
  return (
    <main className="flex flex-col w-full bg-[var(--background)] text-[var(--foreground)]">
      <Profile />
      <About />
      <Skills />
      <WorkExperience />
      <Projects />
      <GitHub />
      <Contact />
    </main>
  );
}
