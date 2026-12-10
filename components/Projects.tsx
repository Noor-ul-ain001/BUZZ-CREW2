import Image from "next/image";
import Link from "next/link";
import Sticker from "@/components/Sticker";
import { PROJECTS } from "@/lib/content";

/** A gallery of live websites, each opening the deployed project in a new tab. */
export default function Projects() {
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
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
            Beauty, property, dental, fashion, food and fitness — websites we designed and built from the ground up.
            Every card opens the real thing.
          </p>
        </div>

        <ul className="projects__grid">
          {PROJECTS.map((p, i) => (
            <li key={p.name} data-reveal style={{ "--d": `${(i % 3) * 70}ms` } as React.CSSProperties}>
              <a
                className={`pcard${"wide" in p && p.wide ? " pcard--wide" : ""}`}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="Visit"
                data-tilt
                aria-label={`Visit ${p.name} (opens in a new tab)`}
              >
                <span className="pcard__media">
                  <Image
                    src={p.image}
                    alt={`${p.name} website preview`}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"
                  />
                  <span className="pcard__bar" aria-hidden="true">
                    <span className="pcard__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="pcard__domain">{p.domain}</span>
                  </span>
                  <span className="pcard__go" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <span className="pcard__body">
                  <span className="pcard__no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pcard__text">
                    <strong>{p.name}</strong>
                    <span>{p.tagline}</span>
                  </span>
                  <span className="pcard__cat">{p.category}</span>
                </span>
              </a>
            </li>
          ))}

          <li data-reveal style={{ "--d": "210ms" } as React.CSSProperties}>
            <Link href="/contact" className="pcard pcard--cta" data-cursor="Talk">
              <span className="pcard__cta-copy">
                <span className="pcard__cta-tag">Your turn</span>
                <span className="pcard__cta-title">
                  Your site could be next. <Sticker name="rocket" className="inline-sticker" />
                </span>
              </span>
              <span className="pcard__cta-foot">
                Start a project <span aria-hidden="true">→</span>
              </span>
              <span className="pcard__cta-glow" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
