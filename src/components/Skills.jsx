import { skillGroups } from "../siteConfig";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">02 — Skills</p>
          <h2>Technical expertise</h2>
          <p>Tools and technologies I use to take a product from idea to something people use.</p>
        </div>

        <div className="skills-grid" data-reveal>
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.label}>
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
