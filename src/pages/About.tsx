import { BIO, EDUCATION, IMAGES, PROJECTS, TOOLBOX } from "../data/content";
export default function About() {
  return (
    <article className="frame inner-page about-page">
      <div className="bio-grid">
        <figure>
          <img src={IMAGES.portrait} alt="Ruby Nguyen" />
          <figcaption className="smalltype">{BIO.fullName}</figcaption>
        </figure>
        <div>
          <p className="eyebrow">About me</p>
          <h1 className="page-title">
            Call me <em>Ruby.</em>
          </h1>
          <p className="intro-text">{BIO.intro}</p>
          <p>{BIO.approach}</p>
          <div className="about-links">
            <a className="text-link" href="#/contact">
              Get in touch
            </a>
            <a
              className="text-link"
              href="https://vohongngocnguyen.wixsite.com/creativeporfolio"
              target="_blank"
              rel="noreferrer"
            >
              Creative folio
            </a>
            <a
              className="text-link"
              href="https://s3974783.wixsite.com/learning-journey/my-interest"
              target="_blank"
              rel="noreferrer"
            >
              My interests
            </a>
          </div>
        </div>
      </div>
      <section className="resume-section">
        <h2>Internships</h2>
        <div>
          {PROJECTS.filter((project) => project.category === "Internship").map(
            (project) => (
              <a
                className="profile-role"
                key={project.slug}
                href={`#/projects/${project.slug}`}
              >
                <h3>{project.title}</h3>
                <p>{project.role}</p>
              </a>
            ),
          )}
        </div>
      </section>
      <section className="resume-section">
        <h2>Education</h2>
        <div>
          {[...EDUCATION].reverse().map((item) => (
            <div className="school" key={item.years}>
              <p className="smalltype">{item.years}</p>
              <h3>{item.school}</h3>
              <p>{item.title}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="resume-section">
        <h2>Skills &amp; tools</h2>
        <div>
          {TOOLBOX.map((group) => (
            <div className="tool-row" key={group.group}>
              <strong>{group.group}</strong>
              <p>{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
