import { Display, Reveal, Section, SectionHeader } from '../components/editorial';
import Photo from '../components/Photo';
import { LIFE } from '../data/profile';

export default function Life() {
  return (
    <Section id="life">
      <SectionHeader
        title="Away from the terminal"
        index="05"
        by="Cricket, travel, the gym, and a farming background that started all of it"
      />

      <Reveal>
        <p className="t-lead life-intro">{LIFE.intro}</p>
      </Reveal>

      <div className="gallery">
        {LIFE.cards.map((card, i) => (
          <Reveal
            as="figure"
            className={card.span === 'wide' ? 'wide' : undefined}
            key={card.src}
            delay={(i % 3) * 70}
          >
            <Photo src={card.src} alt={card.caption} hint={card.src.replace('/images/', '')} />
            <figcaption>
              <Display size="subtitle" as="h3">
                {card.caption}
              </Display>
              <p className="t-small">{card.note}</p>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
