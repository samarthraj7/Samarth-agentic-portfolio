import { Display, Meta, Reveal, Section, SectionHeader } from '../components/editorial';
import { PUBLICATIONS, SKILLS } from '../data/profile';

export default function Research() {
  return (
    <Section id="research">
      <SectionHeader
        title="Published work"
        index="04"
        by="Two Springer conferences and a journal — cricket analytics and agricultural AI"
      />

      {PUBLICATIONS.map((pub, i) => (
        <Reveal className="pub" key={pub.title} delay={i * 80}>
          <Meta tone="ember" bare as="span">
            {String(i + 1).padStart(2, '0')}
          </Meta>
          <div>
            <Display size="subtitle" as="h3">
              {pub.title}
            </Display>
            <Meta className="pub-venue" tone="ember" style={{ marginTop: 8 }}>
              {pub.venue}
            </Meta>
            <p className="t-small pub-authors">{pub.authors}</p>
          </div>
        </Reveal>
      ))}

      <Reveal>
        <div className="skills">
          {SKILLS.map((group) => (
            <div className="skill-group" key={group.group}>
              <Meta>{group.group}</Meta>
              <ul className="skill-list t-body">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
