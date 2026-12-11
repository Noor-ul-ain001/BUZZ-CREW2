"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import Sticker from "@/components/Sticker";
import { PROJECT_GROUPS, PROJECTS } from "@/lib/content";

type Filter = "All" | (typeof PROJECT_GROUPS)[number];

/**
 * Filterable gallery of live sites. Cards are hidden with the `hidden` attribute rather than
 * unmounted, so the reveal-on-scroll classes the observer adds to each `<li>` survive filtering.
 */
export default function ProjectsGrid({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [touched, setTouched] = useState(false);
  const gridRef = useRef<HTMLUListElement>(null);
  // A limited preview (home page) shows the first few projects, no filters, and links to the full gallery.
  const preview = limit !== undefined && limit < PROJECTS.length;
  const items = preview ? PROJECTS.slice(0, limit) : PROJECTS;

  const filters: Filter[] = [
    "All",
    ...PROJECT_GROUPS.filter((g) => PROJECTS.some((p) => p.group === g)),
  ];
  const count = (f: Filter) =>
    f === "All"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.group === f).length;

  function choose(f: Filter) {
    setFilter(f);
    setTouched(true);
    // Cards that were hidden while the page scrolled past never got revealed: show them now.
    gridRef.current
      ?.querySelectorAll("[data-reveal]")
      .forEach((n) => n.classList.add("is-in"));
  }

  return (
    <>
      {preview ? null : (
        <div className="projects__bar" data-reveal>
          <div
            className="projects__filters"
            role="group"
            aria-label="Filter projects by industry"
          >
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                className="projects__filter"
                aria-pressed={filter === f}
                onClick={() => choose(f)}
              >
                {f}
                <span className="projects__filter-count">{count(f)}</span>
              </button>
            ))}
          </div>
          <p className="projects__live" aria-live="polite">
            <span className="projects__pulse" aria-hidden="true" />
            {count(filter)} {count(filter) === 1 ? "site" : "sites"} live now
          </p>
        </div>
      )}

      <ul
        className={`projects__grid${preview ? " projects__grid--preview" : ""}`}
        ref={gridRef}
        data-filter={filter}
        data-touched={touched || undefined}
      >
        {items.map((p, i) => {
          const wide = "wide" in p && p.wide && filter === "All";
          return (
            <li
              key={p.name}
              data-reveal
              data-wide={wide || undefined}
              hidden={filter !== "All" && p.group !== filter}
              style={{ "--d": `${(i % 3) * 70}ms` } as React.CSSProperties}
            >
              <a
                className={`pcard${wide ? " pcard--wide" : ""}`}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="Visit"
                data-tilt
                aria-label={`Visit ${p.name}, ${p.category} (opens in a new tab)`}
              >
                <span className="pcard__media">
                  <Image
                    src={p.image}
                    alt={`${p.name} website preview`}
                    fill
                    priority={i === 0}
                    sizes={
                      wide
                        ? "(max-width: 600px) 100vw, 60vw"
                        : "(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"
                    }
                  />
                  <span className="pcard__bar" aria-hidden="true">
                    <span className="pcard__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="pcard__domain">{p.domain}</span>
                  </span>
                  {"isNew" in p && p.isNew ? (
                    <span className="pcard__new">New</span>
                  ) : null}
                  <span className="pcard__go" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <span className="pcard__body">
                  <span className="pcard__no">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="pcard__text">
                    <strong>{p.name}</strong>
                    <span>{p.tagline}</span>
                  </span>
                  <span className="pcard__cat">{p.category}</span>
                  {wide ? (
                    <span className="pcard__visit" aria-hidden="true">
                      Visit live site <span>→</span>
                    </span>
                  ) : null}
                </span>
              </a>
            </li>
          );
        })}

        <li
          data-reveal
          className="projects__cta-cell"
          style={{ "--d": "140ms" } as React.CSSProperties}
        >
          {preview ? (
            <Link
              href="/projects"
              className="pcard pcard--cta"
              data-cursor="View"
            >
              <span className="pcard__cta-copy">
                <span className="pcard__cta-tag">
                  {PROJECTS.length - items.length} more live
                </span>
                <span className="pcard__cta-title">
                  See the full gallery.{" "}
                  <Sticker name="laptop" className="inline-sticker" />
                </span>
              </span>
              <span className="pcard__cta-foot">
                All {PROJECTS.length} projects <span aria-hidden="true">→</span>
              </span>
              <span className="pcard__cta-glow" aria-hidden="true" />
            </Link>
          ) : (
            <Link
              href="/contact"
              className="pcard pcard--cta"
              data-cursor="Talk"
            >
              <span className="pcard__cta-copy">
                <span className="pcard__cta-tag">Your turn</span>
                <span className="pcard__cta-title">
                  Your site could be next.{" "}
                  <Sticker name="rocket" className="inline-sticker" />
                </span>
              </span>
              <span className="pcard__cta-foot">
                Start a project <span aria-hidden="true">→</span>
              </span>
              <span className="pcard__cta-glow" aria-hidden="true" />
            </Link>
          )}
        </li>
      </ul>
    </>
  );
}
