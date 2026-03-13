import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AnimatedBackground from "@/components/AnimatedBackground";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Hackathon from "@/components/Hackathon";
import Contact from "@/components/Contact";
import GitHubCalendar from "react-github-calendar";

export default function Home() {
  return (
    <main className="relative">
      <AnimatedBackground />
      <Navbar />
      <Hero />
      <Projects />
      <Skills />
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">GitHub Activity</h2>
          <div className="glass-effect rounded-lg p-6">
            <GitHubCalendar username="Abhishekvenky010" />
          </div>
        </div>
      </section>
      <Hackathon />
      <Contact />
    </main>
  );
}
