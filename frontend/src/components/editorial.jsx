/**
 * Editorial primitives — the visual language of the site, ported from the
 * Priora app.
 *
 * Four ideas, borrowed from print and from scroll-driven web layouts:
 *   1. `(parenthetical)` micro-labels instead of headings shouting.
 *   2. Numbered sections separated by air and a hairline, not cards.
 *   3. Oversized display type with tight tracking.
 *   4. Things arrive — nothing is simply painted on screen.
 *
 * Every animation is decorative. If a reveal never fires the content still
 * reads at full opacity, because a broken animation must not hide the page.
 */
import { useEffect, useRef, useState } from 'react';

/* ------------------------------------------------------------------ mark ---- */

/**
 * The mark: the handwritten signature.
 *
 * Shipped as two tinted cutouts rather than one recoloured image — navy for the
 * cream canvas, cream for the navy one — because a filter that turns #142449
 * into #E0D2BC without muddying the antialiased strokes does not exist. CSS
 * picks the right one off `data-theme`.
 */
export function Logo({ size = 26, style }) {
  return (
    <span className="sig" style={{ height: size, ...style }}>
      <img className="sig-navy" src="/signature-navy.png" alt="Samarth Rajendra" />
      <img className="sig-cream" src="/signature-cream.png" alt="" aria-hidden="true" />
    </span>
  );
}

/* ------------------------------------------------------------------ type ---- */

/** `(Selected work)` — the small tracked label that sets the tone everywhere. */
export function Meta({ children, tone = 'muted', bare, as: Tag = 'p', className = '', style }) {
  return (
    <Tag className={`t-meta tone-${tone} ${className}`.trim()} style={style}>
      {bare ? children : <>({children})</>}
    </Tag>
  );
}

export function Display({
  children,
  size = 'display',
  tone = 'ink',
  as: Tag = 'h2',
  className = '',
  style,
}) {
  return (
    <Tag className={`t-${size} tone-${tone} ${className}`.trim()} style={style}>
      {children}
    </Tag>
  );
}

export function Hairline({ strong, style }) {
  return <hr className={strong ? 'hairline strong' : 'hairline'} style={style} />;
}

/**
 * `Selected work (02)` over a rule, with an optional byline underneath — the
 * repeating structural unit of every long page.
 */
export function SectionHeader({ title, index, by, right }) {
  return (
    <header className="section-header">
      <Hairline strong />
      <div className="section-header-row">
        <div className="section-header-title">
          <Display size="title">{title}</Display>
          {index && <span className="t-numeral section-header-index">({index})</span>}
        </div>
        {right}
      </div>
      {by && <Meta style={{ marginTop: 8 }}>{by}</Meta>}
    </header>
  );
}

/* ---------------------------------------------------------------- motion ---- */

/** Fade + rise when the element scrolls into view. */
export function Reveal({ children, delay = 0, as: Tag = 'div', className = '', style, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'in' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * A headline whose words arrive one after another. Each word is its own inline
 * block so it can move independently, which means this wraps on word
 * boundaries and cannot hyphenate — short display lines only.
 */
export function RevealWords({ text, size = 'display', tone = 'ink', delay = 0, stagger = 70, as }) {
  const Tag = as || 'h1';
  return (
    <Tag className={`t-${size} tone-${tone}`} style={{ display: 'flex', flexWrap: 'wrap' }}>
      {text.split(/\s+/).map((word, i) => (
        <Reveal
          key={`${word}-${i}`}
          as="span"
          delay={delay + i * stagger}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
        >
          {word}
        </Reveal>
      ))}
    </Tag>
  );
}

/**
 * The repeating band: `PREPARED BEATS CLEVER —`. Content is rendered twice and
 * translated by half, so the loop never shows an edge.
 */
export function TextMarquee({ items, tone = 'ink', duration = 34, reverse }) {
  const run = [...items, ...items];
  return (
    <div
      className="marquee"
      aria-hidden="true"
      style={{ '--marquee-duration': `${duration}s` }}
    >
      <div
        className="marquee-track"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {run.map((text, i) => (
          <span key={i} className={`tone-${tone}`}>
            {text} —
          </span>
        ))}
      </div>
    </div>
  );
}

/** Scroll position as a hairline that fills across the top of the page. */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="scroll-progress">
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

/* ------------------------------------------------------------- structure ---- */

/** Near-flat gradient, a typesetting grid at the edge of visibility, and one
 *  slow ember wash that keeps a very dark page from looking switched off. */
export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop-grid">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="orb orb-a" />
      <div className="orb orb-b" />
    </div>
  );
}

export function Section({ id, children }) {
  return (
    <section id={id} className="section">
      {children}
    </section>
  );
}
