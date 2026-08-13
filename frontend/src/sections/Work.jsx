import { Display, Meta, Reveal, Section, SectionHeader } from '../components/editorial';
import { EXPERIENCE } from '../data/profile';

export default function Work() {
  return (
    <Section id="work">
      <SectionHeader
        title="Where I have worked"
        index="02"
        by="Founding, and shipping AI that people use"
      />

      {EXPERIENCE.map((job, i) => (
        <Reveal className="entry" key={job.n + job.role} delay={i * 80}>
          <Meta tone="ember" bare as="span">
            {job.n}
          </Meta>

          <div className="entry-body">
            <Display size="subtitle" as="h3">
              {job.role}
            </Display>
            <Meta tone="ember" style={{ margin: '6px 0 12px' }}>
              {job.company}
            </Meta>
            <p>{job.body}</p>
            <ul className="entry-points">
              {job.points.map((point) => (
                <li className="t-body" key={point}>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="entry-aside">
            <Meta as="span">{job.period}</Meta>
            <p className="t-small tone-muted" style={{ margin: '6px 0 0' }}>
              {job.place}
            </p>
          </div>
        </Reveal>
      ))}
    </Section>
  );
}
