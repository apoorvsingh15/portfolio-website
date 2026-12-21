import React, { useEffect, useRef, useState } from 'react';
import logoImg from '../assets/logo.jpg';

const ASSET = '/sandsort';

const SHOTS = [
  { file: '01_menu', alt: 'Sand Sort main menu with three corked jars on a shelf' },
  { file: '02_level', alt: 'A hard level with thirteen jars of mixed sand' },
  { file: '03_turn', alt: 'A Turn level: rotate the board so the sand sifts into the right cups' },
  { file: '04_daily', alt: 'The daily mystery jar revealing a Legendary reward' },
  { file: '05_win', alt: 'Level complete with stars and coins' },
  { file: '06_easy', alt: 'An early level teaching the first pours' },
  { file: '07_shop', alt: 'The shop with the starter pack and remove ads' },
];

const LOOP = [
  { icon: 'fas fa-hand-pointer', title: 'Tap', text: 'Pick a jar. The top layer of sand is what you can pour.' },
  { icon: 'fas fa-fill-drip', title: 'Pour', text: 'Pour it onto the same colour or into an empty jar, and watch every grain fall.' },
  { icon: 'fas fa-check-circle', title: 'Cork', text: 'Fill a jar with one colour and it gets corked with a pop. Cork every jar to win.' },
];

const FEATURES = [
  { icon: 'fas fa-braille', title: 'Real sand', text: 'Thousands of grains pour as a stream and pile up in the jar. No two pours look the same.' },
  { icon: 'fas fa-sync-alt', title: 'Turn levels', text: 'Every few levels, rotate the whole board and let the sand sift through sieves into the right cups.' },
  { icon: 'fas fa-gift', title: 'Daily mystery jar', text: 'Uncork a jar once a day. The colour of the sand reveals a Common, Rare or Legendary reward.' },
  { icon: 'fas fa-headphones', title: 'Made to relax', text: 'Soft sand and cork sounds, a calm music bed and no timers. Play at your own pace.' },
  { icon: 'fas fa-cloud', title: 'Cloud save', text: 'Signed in with Google Play Games, your level and coins come back after a reinstall or on a new phone.' },
  { icon: 'fas fa-plane', title: 'Plays offline', text: 'No internet needed to play. Progress syncs the next time you are online.' },
];

const STACK = [
  'Unity 6', 'C#', '2D URP', 'IL2CPP · ARM64', 'Custom sand simulation', 'Level solver',
  'Google Mobile Ads + AppLovin', 'Unity IAP + receipt checks', 'Play Games + Cloud Save',
  'GameAnalytics', 'Play In-App Review',
];

const BUILD_NOTES = [
  {
    title: 'Every grain really falls',
    text: 'The sand is a custom particle simulation: each pour sends a stream of grains that land and settle into the jar, so the satisfying part of the game is the physics itself, not an animation.',
  },
  {
    title: 'Every level is solvable',
    text: 'Levels come from a generator that only keeps a board after a solver proves it can be finished in a sensible number of moves. The 21 Turn levels are hand-designed and solver-checked too.',
  },
  {
    title: 'Built for every screen',
    text: 'I tested the layout on fifteen phone and tablet profiles, from small 16:9 Androids to notched iPhones, foldables and iPads, and fixed safe areas, tablet columns and banner spacing until each one fit.',
  },
  {
    title: 'Fair to players, quick to ship',
    text: 'No full-screen ads before level 8, and only ever after a win, never mid-puzzle. Reward videos are always the player\'s choice. From the first prototype to closed testing on Google Play took four days, with a new build almost every day after.',
  },
];

function getInitialTheme(): boolean {
  try {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) return saved === 'true';
  } catch (_) { /* ignore */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function SoonButton({ large = false }: { large?: boolean }): React.JSX.Element {
  return (
    <span className={`ss-play${large ? ' ss-play--large' : ''}`} aria-label="Coming soon to Google Play">
      <i className="fab fa-google-play" aria-hidden="true" />
      <span>
        <small>Coming soon on</small>
        Google Play
      </span>
    </span>
  );
}

export default function SandSortPage(): React.JSX.Element {
  const [darkMode, setDarkMode] = useState<boolean>(getInitialTheme);
  const shotsRef = useRef<HTMLDivElement>(null);

  // Same theme switch (and saved preference) as the rest of the portfolio
  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) html.removeAttribute('data-theme');
    else html.setAttribute('data-theme', 'light');
    try {
      localStorage.setItem('darkMode', String(darkMode));
    } catch (_) { /* ignore */ }
  }, [darkMode]);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach(t => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  const scrollShots = (dir: number): void => {
    const el = shotsRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(240, el.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <div className="ss">
      <div className="ss-sand" aria-hidden="true" />

      <nav className="ss-nav">
        <a className="ss-nav-home" href="/" aria-label="Back to Apoorv Singh's portfolio">
          <img src={logoImg} alt="" />
          <span><i className="fas fa-arrow-left" aria-hidden="true" /> Portfolio</span>
        </a>
        <ul className="ss-nav-links">
          <li><a href="#trailer">Trailer</a></li>
          <li><a href="#play">How to play</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#build">Behind the build</a></li>
        </ul>
        <button
          className="btn-theme"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => setDarkMode(d => !d)}
        >
          <i className={darkMode ? 'fas fa-sun' : 'fas fa-moon'} />
        </button>
      </nav>

      {/* Hero */}
      <header className="ss-hero">
        <div className="ss-hero-text">
          <span className="ss-eyebrow">Android game · In closed testing</span>
          <h1 className="ss-title" aria-label="Sand Sort">
            {'SAND'.split('').map((c, i) => <span key={`a${i}`} className={`ss-l ss-l${i}`}>{c}</span>)}
            <span className="ss-gap" />
            {'SORT'.split('').map((c, i) => <span key={`b${i}`} className={`ss-l ss-l${i + 4}`}>{c}</span>)}
          </h1>
          <p className="ss-tagline">Pour. Sort. Relax.</p>
          <p className="ss-lede">
            A calm puzzle about pouring coloured sand. Tap a jar, pour onto the same colour, and watch
            <strong> every grain really fall</strong>. Fill a jar with one colour and it gets corked with a satisfying pop.
          </p>
          <div className="ss-cta">
            <SoonButton />
            <a className="ss-ghost" href="#trailer"><i className="fas fa-play" aria-hidden="true" /> Watch the trailer</a>
          </div>
          <ul className="ss-facts">
            <li><strong>150+</strong> levels</li>
            <li><strong>12</strong> sand colours</li>
            <li><strong>Free</strong> to play</li>
            <li><strong>Offline</strong> play</li>
          </ul>
        </div>
        <div className="ss-hero-art">
          <div className="ss-glow" aria-hidden="true" />
          <div className="ss-phone">
            <video src={`${ASSET}/hero_loop.mp4`} autoPlay muted loop playsInline poster={`${ASSET}/shots/02_level.webp`} aria-label="Sand pouring between jars in Sand Sort" />
          </div>
        </div>
      </header>

      {/* Trailer */}
      <section className="ss-section" id="trailer">
        <div className="section-header reveal">
          <span className="section-tag">Trailer</span>
          <h2 className="ss-h2">Sixty seconds of calm</h2>
        </div>
        <div className="ss-video reveal">
          <video controls preload="none" playsInline poster={`${ASSET}/trailer_poster.webp`} src={`${ASSET}/trailer.mp4`}>
            Your browser can't play this video.
          </video>
        </div>
      </section>

      {/* How to play */}
      <section className="ss-section" id="play">
        <div className="section-header reveal">
          <span className="section-tag">How to play</span>
          <h2 className="ss-h2">Tap. Pour. Cork.</h2>
          <p className="ss-sub">Short levels for a quick break, getting trickier as more colours and jars arrive. Stuck? Undo, take a hint or add an extra jar.</p>
        </div>
        <div className="ss-loop">
          {LOOP.map((step, i) => (
            <article className={`ss-card reveal reveal-d${i + 1}`} key={step.title}>
              <span className="ss-card-icon"><i className={step.icon} aria-hidden="true" /></span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>

        <div className="ss-shots-wrap reveal">
          <button className="ss-shots-btn ss-shots-btn--prev" onClick={() => scrollShots(-1)} aria-label="Previous screenshots">
            <i className="fas fa-chevron-left" />
          </button>
          <div className="ss-shots" ref={shotsRef} tabIndex={0} aria-label="Screenshots">
            {SHOTS.map(s => (
              <img key={s.file} src={`${ASSET}/shots/${s.file}.webp`} alt={s.alt} loading="lazy" width="540" height="1140" />
            ))}
          </div>
          <button className="ss-shots-btn ss-shots-btn--next" onClick={() => scrollShots(1)} aria-label="Next screenshots">
            <i className="fas fa-chevron-right" />
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="ss-section" id="features">
        <div className="section-header reveal">
          <span className="section-tag">Features</span>
          <h2 className="ss-h2">Small game, lots of care</h2>
        </div>
        <div className="ss-features">
          {FEATURES.map((f, i) => (
            <article className={`ss-card ss-feature reveal reveal-d${(i % 3) + 1}`} key={f.title}>
              <span className="ss-card-icon"><i className={f.icon} aria-hidden="true" /></span>
              <div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Behind the build */}
      <section className="ss-section" id="build">
        <div className="section-header reveal">
          <span className="section-tag">Behind the build</span>
          <h2 className="ss-h2">Made by one developer</h2>
          <p className="ss-sub">Designed, coded and shipped by me under <strong>BiggBee Studios</strong>.</p>
        </div>
        <div className="ss-notes">
          {BUILD_NOTES.map((n, i) => (
            <article className={`ss-card reveal reveal-d${(i % 4) + 1}`} key={n.title}>
              <h3>{n.title}</h3>
              <p>{n.text}</p>
            </article>
          ))}
        </div>
        <ul className="ss-stack reveal" aria-label="Tech stack">
          {STACK.map(t => <li key={t}>{t}</li>)}
        </ul>
      </section>

      {/* Final CTA */}
      <section className="ss-final reveal">
        <img src={`${ASSET}/icon.png`} alt="Sand Sort app icon" width="112" height="112" />
        <h2 className="ss-h2">Take a breath. Pour some sand.</h2>
        <p>Free on Android, coming soon to Google Play. Plays offline.</p>
        <SoonButton large />
      </section>

      <footer className="footer">
        <img className="footer-avatar" src={logoImg} alt="Apoorv Singh" />
        <p className="footer-tagline">Living, learning, &amp; leveling up one day at a time.</p>
        <div className="social-icons">
          <a href="https://www.linkedin.com/in/apoorv-singh-07943622/" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
          <a href="https://github.com/apoorvsingh15" aria-label="GitHub"><i className="fab fa-github-alt"></i></a>
          <a href="https://twitter.com/apoorv_singh15" aria-label="Twitter"><i className="fab fa-twitter-square"></i></a>
        </div>
        <p className="footer-text"><a href="/">← Back to the portfolio</a></p>
        <p className="footer-text">Handcrafted by me &copy; 2026</p>
      </footer>
    </div>
  );
}
