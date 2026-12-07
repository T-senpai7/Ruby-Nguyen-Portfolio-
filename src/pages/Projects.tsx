import { CATEGORIES, PROJECTS, type Project } from "../data/content";
import { navigate } from "../hooks/useHashRoute";

type Filter = (typeof CATEGORIES)[number];

export function readFilter(search: string): Filter {
  const value = new URLSearchParams(search).get("category");
  return (
    CATEGORIES.find((category) => category.toLowerCase() === value) ?? "All"
  );
}

function filterQuery(filter: Filter) {
  return filter === "All" ? "" : `?category=${filter.toLowerCase()}`;
}

export default function Projects({ filter }: { filter: Filter }) {
  const matches = PROJECTS.filter(
    (p) => filter === "All" || p.category === filter,
  );
  return (
    <section className="frame inner-page work-index">
      <h1 className="page-title">
        Project <em>index</em>
      </h1>
      <div className="filter-bar">
        <span className="smalltype" id="filter-label">
          Category
        </span>
        <div className="filters" role="group" aria-labelledby="filter-label">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={category === filter}
              onClick={() =>
                navigate(`/projects${filterQuery(category)}`, { replace: true })
              }
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="index-labels smalltype">
        <span aria-live="polite">
          {matches.length} {matches.length === 1 ? "project" : "projects"}
        </span>
        <span>My role</span>
      </div>
      <div>
        {matches.map((project) => (
          <a
            className="index-row"
            key={project.slug}
            href={`#/projects/${project.slug}${filterQuery(filter)}`}
          >
            <img
              src={project.img}
              alt=""
              loading="lazy"
              className={`crop-${project.slug}`}
            />
            <div className="index-title">
              <span className="eyebrow">{project.category}</span>
              <h2>{project.title}</h2>
            </div>
            <p className="index-role">{project.role}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export function ProjectDetail({
  project,
  filter,
}: {
  project: Project;
  filter: Filter;
}) {
  return (
    <article className="frame inner-page case-file">
      <a className="text-link" href={`#/projects${filterQuery(filter)}`}>
        Project index
      </a>
      <div className="case-grid">
        <header className="case-summary">
          <p className="eyebrow">{project.format}</p>
          <h1>{project.title}</h1>
          <dl className="facts">
            {[
              ["My role", project.role],
              ["Location", project.location],
              ["Year", project.year],
            ].map(
              ([label, value]) =>
                value && (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ),
            )}
          </dl>
          {project.link && (
            <a
              className="button solid"
              href={project.link.url}
              target="_blank"
              rel="noreferrer"
            >
              {project.link.label}
            </a>
          )}
        </header>
        <figure className="case-cover">
          <img src={project.img} alt={project.title} />
          <figcaption>{project.tags.join(" / ")}</figcaption>
        </figure>
      </div>
      <section className="case-chapter">
        <h2>Project brief</h2>
        <div>
          <p>{project.brief}</p>
          {project.audience && (
            <>
              <h3>Audience</h3>
              <p>{project.audience}</p>
            </>
          )}
        </div>
      </section>
      {project.highlights && (
        <section className="case-chapter">
          <h2>Highlights</h2>
          <ul>
            {project.highlights.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
