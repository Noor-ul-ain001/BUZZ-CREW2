import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Projects from "@/components/Projects";
import NextPage from "@/components/NextPage";

export const metadata: Metadata = {
  title: "Projects",
  description: "Live websites designed and built by Buzz Crew — from beauty and real estate to dental, fashion, food and fitness.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="page">
      <PageHero
        id="projects"
        eyebrow="Live projects"
        title={["Live sites,", { accent: "real impact" }]}
        lead="Education, aesthetics, property, dental, fashion, food and fitness — websites we designed and built from the ground up. Every card opens the real thing."
        stickers={["laptop", "rocket", "trophy"]}
        marquee="Projects"
      />
      <Projects />
      <NextPage id="projects" />
    </main>
  );
}
