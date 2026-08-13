import {
  Display,
  Hairline,
  Logo,
  Meta,
  Reveal,
  Section,
  SectionHeader,
} from '../components/editorial';
import ContactForm from '../components/ContactForm';
import { LINKS, NOW, PROFILE } from '../data/profile';

const ROWS = [
  { label: 'Email', value: LINKS.email, href: `mailto:${LINKS.email}` },
  { label: 'LinkedIn', value: 'in/samarth-rajendra', href: LINKS.linkedin },
  { label: 'GitHub', value: 'samarthraj7', href: LINKS.github },
  { label: 'Instagram', value: '@samarth_raj7', href: LINKS.instagram },
  { label: 'Résumé', value: 'PDF, one page', href: LINKS.resume },
];

export default function Contact({ onAskAssistant }) {
  return (
    <Section id="contact">
      <SectionHeader title="What comes next" index="06" by={PROFILE.status} />

      <div className="contact-grid">
        <Reveal>
          <Meta tone="ember">Currently</Meta>
          <ul className="now-list" style={{ marginTop: 12 }}>
            {NOW.map((item, i) => (
              <li className="t-body" key={item}>
                <span className="t-numeral">{String(i + 1).padStart(2, '0')}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={90}>
          <Display size="title" as="h3">
            Say hello.
          </Display>
          <p className="t-body tone-muted" style={{ margin: '10px 0 0', maxWidth: '46ch' }}>
            Reply guaranteed. If you would rather interrogate my résumé first, my AI assistant knows
            all of it and never gets tired of the same question.
          </p>

          <div className="link-rows">
            {ROWS.map((row) => (
              <a
                className="link-row"
                key={row.label}
                href={row.href}
                target={row.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
              >
                <Meta as="span">{row.label}</Meta>
                <span className="t-body">{row.value}</span>
                <span className="arrow">↗</span>
              </a>
            ))}
          </div>

          <button className="btn ghost" style={{ marginTop: 24 }} onClick={onAskAssistant}>
            Ask the assistant instead
          </button>
        </Reveal>
      </div>

      <Reveal className="reachout">
        <Hairline strong />
        <div className="reachout-grid">
          <div>
            <Meta tone="ember">Leave me a note</Meta>
            <Display size="title" as="h3" style={{ marginTop: 10 }}>
              Or just tell me here.
            </Display>
            <p className="t-body tone-muted" style={{ margin: '12px 0 0', maxWidth: '34ch' }}>
              Fill this in and it arrives in my inbox with your address attached, so I can reply
              directly. No newsletter, no list — I do not have one.
            </p>
          </div>
          <ContactForm />
        </div>
      </Reveal>

      <Reveal className="signoff">
        <Logo size={92} />
      </Reveal>

      <footer className="footer">
        <Meta as="span">{PROFILE.name} · Los Angeles</Meta>
        <Meta as="span">Built with React · Assistant runs on Groq</Meta>
      </footer>
    </Section>
  );
}
