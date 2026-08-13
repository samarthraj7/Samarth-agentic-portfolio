import { Display, Meta, Reveal, Section, SectionHeader } from '../components/editorial';
import { PROJECTS } from '../data/profile';

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeader
        title="Things I have built"
        index="03"
        by="Robotics, GPU systems, research, and the occasional weekend"
      />

      <div className="projects">
        {PROJECTS.map((p, i) => (
          <Reveal className="project" key={p.n} delay={(i % 2) * 70}>
            <div className="project-head">
              <span className="t-numeral">{p.n}</span>
              <Display size="subtitle" as="h3">
                {p.title}
              </Display>
            </div>
            <Meta style={{ marginTop: 8 }}>
              {p.kind} · {p.year}
            </Meta>
            <p className="t-body">{p.body}</p>
            <div className="project-metrics">
              {p.metrics.map((m) => (
                <span className="metric" key={m}>
                  {m}
                </span>
              ))}
            </div>
            {p.link && (
              <a className="t-small project-link" href={p.link} target="_blank" rel="noreferrer">
                View on GitHub ↗
              </a>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
