import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative">
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-purple-200/50 dark:bg-purple-900/30 rounded-full filter blur-3xl animate-blob-spin"></div>
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-amber-200/50 dark:bg-amber-900/30 rounded-full filter blur-3xl animate-blob-spin animation-delay-5000"></div>
      </div>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        {/* <Blog /> */}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
