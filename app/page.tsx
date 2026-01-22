"use client";
import { startTour } from "@/components/tour";
import About from "@/components/about";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import Intro from "@/components/intro";
import Projects from "@/components/projects";
import SectionDivider from "@/components/section-divider";
import Skills from "@/components/skills";

export default function Home() {
  return (
    <main className="flex flex-col items-center px-4">
      <Intro />
      <SectionDivider />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
      <button
        onClick={startTour}
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          width: "52px",
          height: "52px",
          borderRadius: "50%",
          backgroundColor: "#111827",
          color: "white",
          fontSize: "14px",
          fontWeight: "600",
          border: "none",
          cursor: "pointer",
          zIndex: 1000,
          boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
        }}
      >
        ?
      </button>

    </main>
  );
}
