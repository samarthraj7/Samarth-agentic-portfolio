import { Meta, Reveal, Section, SectionHeader } from '../components/editorial';
import Photo from '../components/Photo';
import { EDUCATION } from '../data/profile';

export default function About() {
  return (
    <Section id="about">
      <SectionHeader title="Who is writing" index="01" by="Los Angeles, by way of Bengaluru" />

      <div className="about-grid">
        <Reveal>
          <Photo
            src="/images/portrait.jpg"
            alt="Samarth Rajendra"
            className="portrait"
            hint="portrait.jpg"
          />
          <Meta className="portrait-caption" style={{ marginTop: 10 }}>
            Samarth Rajendra
          </Meta>
        </Reveal>

        <Reveal delay={90} className="about-copy">
          <p className="t-lead">
            I like the part of machine learning that survives contact with users. At British Telecom
            that meant taking a summarization model from a 70% rejection rate down to about 20% and
            watching 27,000 people use it every day — prompt orchestration, fine-tuning, RAG and
            agentic loops, all of it in service of an output someone would actually accept.
          </p>
          <p>
            That instinct turned into Priora. It started as my work at Second Differential and
            became a product: an agentic research pipeline that replaces a dozen browser tabs with a
            dossier in about three minutes, built to keep every fact locked to the right person and
            the model bill down near zero on repeat lookups.
          </p>
          <p>
            The research side started with cricket, because I have never been able to leave the game
            alone, and moved to satellite imagery over Karnataka, because I grew up around farming
            and wanted the work to matter to people I know. Three papers came out of it, two with
            Springer.
          </p>
          <p>
            Now I am at USC doing an MS in Computer Science with an AI specialization, pushing
            further into robot perception, Vision Transformers and GPU-accelerated inference, and
            looking for the team where the next few years of this go.
          </p>

          <div className="education">
            <Meta tone="ember">Education</Meta>
            <div style={{ marginTop: 12 }}>
              {EDUCATION.map((e) => (
                <div className="edu-row" key={e.school}>
                  <div>
                    <p className="t-subtitle" style={{ margin: 0 }}>
                      {e.school}
                    </p>
                    <p className="t-small tone-muted" style={{ margin: '4px 0 0' }}>
                      {e.degree} · {e.detail}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <Meta as="span">{e.period}</Meta>
                    <p className="t-small tone-muted" style={{ margin: '4px 0 0' }}>
                      {e.place}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
