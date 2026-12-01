import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";

export default function HomePage() {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] transition-colors dark:bg-black dark:text-white">
      <Navbar />
      <main className="pb-12">
        <Hero />
        <Skills />
        <Experience />
      </main>
    </div>
  );
}
