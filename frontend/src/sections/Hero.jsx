import { Meta, Reveal } from '../components/editorial';
import { LINKS, PROFILE, STATS } from '../data/profile';
import signature from '../assets/signature-full.svg?raw';

export default function Hero({ onAskAssistant }) {
  return (
    <section className="hero" id="top">
      <Reveal className="hero-eyebrow" delay={60}>
        <span className="status-dot" />
        <Meta tone="ember" as="span">
          {PROFILE.status}
        </Meta>
      </Reveal>

      <h1 className="hero-name">
        <span className="sr-only">{PROFILE.name}</span>
        {/* Inlined so it inherits the text colour and needs no second request.
            The wrapper is what the writing animation is applied to. */}
        <span
          className="hero-sig"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: signature }}
        />
      </h1>

      <Reveal delay={420}>
        <p className="t-title hero-tagline">{PROFILE.tagline}</p>
      </Reveal>

      <Reveal delay={560}>
        <p className="t-lead hero-lead">{PROFILE.intro}</p>
      </Reveal>

      <Reveal className="hero-actions" delay={620}>
        <a className="btn" href="#work">
          See the work
        </a>
        <button className="btn ghost" onClick={onAskAssistant}>
          Ask my AI assistant
        </button>
        <a className="btn ghost" href={LINKS.resume} target="_blank" rel="noreferrer">
          Download résumé
        </a>
      </Reveal>

      <Reveal className="hero-facts" delay={720}>
        <Meta as="span">{PROFILE.role}</Meta>
        <Meta as="span">{PROFILE.location}</Meta>
        <Meta as="span">USC · MS Computer Science</Meta>
      </Reveal>

      <div className="stats">
        {STATS.map((stat, i) => (
          <Reveal className="stat" key={stat.label} delay={i * 70}>
            <div className="stat-value">{stat.value}</div>
            <p className="t-small stat-label">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
