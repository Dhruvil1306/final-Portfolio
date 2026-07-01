import { profile, timeline } from "../siteConfig";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">01 — About</p>
          <h2>Education &amp; experience</h2>
          <p>{profile.bio}</p>
        </div>

        <div className="timeline" data-reveal>
          {timeline.map((entry, i) => (
            <div className="timeline-item" key={`${entry.title}-${i}`}>
              <div className="timeline-marker">
                <span className={`timeline-dot timeline-dot--${entry.type}`} />
                {i < timeline.length - 1 ? <span className="timeline-line" /> : null}
              </div>
              <div className="timeline-content">
                <span className={`timeline-tag timeline-tag--${entry.type}`}>
                  {entry.type === "work" ? "Work" : "Education"}
                </span>
                <span className="timeline-dates">{entry.dates}</span>
                <h3>{entry.title}</h3>
                <p className="timeline-place">{entry.place}</p>
                <p>{entry.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
