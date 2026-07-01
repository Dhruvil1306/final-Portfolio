import { projects } from "../siteConfig";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">03 — Projects</p>
          <h2>Selected work</h2>
          <p>A few things I've built across mobile, web and data.</p>
        </div>

        {projects.length === 0 ? (
          <div className="empty-state" data-reveal>
            <span className="eyebrow">~/projects $ ls</span>
            <p>
              Nothing here yet — projects are on the way. Add them to{" "}
              <code>src/siteConfig.js</code> and they'll show up here automatically.
            </p>
          </div>
        ) : (
          <div className="projects-grid" data-reveal>
            {projects.map((project) => (
              <div className="project-card" key={project.title}>
                {project.image ? (
                  <div className="project-image">
                    <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
                  </div>
                ) : null}
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="stack-chips">
                    {project.stack.map((tech) => (
                      <span className="chip" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.link ? (
                    <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                      View project →
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
