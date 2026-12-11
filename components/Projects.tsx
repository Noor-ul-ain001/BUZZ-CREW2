import ProjectsGrid from "@/components/ProjectsGrid";
import Sticker from "@/components/Sticker";

/** A gallery of live websites, each opening the deployed project in a new tab. */
export default function Projects({ limit }: { limit?: number }) {
  return (
    <section
      id="projects"
      className="section projects"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow" data-reveal>
              <span className="dot" /> Live projects
            </p>
            <h2 id="projects-title" className="display" data-reveal>
              Live sites, <span className="soft">real impact</span>{" "}
              <Sticker name="laptop" className="inline-sticker" />
            </h2>
          </div>
          <p className="section-lead" data-reveal>
            Education, aesthetics, property, dental, fashion, food and fitness —
            websites we designed and built from the ground up.{" "}
            {limit
              ? "A few favourites below — every card opens the real thing."
              : "Filter by industry, then open the real thing."}
          </p>
        </div>

        <ProjectsGrid limit={limit} />
      </div>
    </section>
  );
}
