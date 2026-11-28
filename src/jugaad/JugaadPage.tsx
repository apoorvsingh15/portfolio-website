import React, { useEffect, useRef, useState } from 'react';
import logoImg from '../assets/logo.jpg';

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.BiggBeeStudios.JugaadTruckVsZombies';
const ASSET = '/jugaad';

const SHOTS = [
  { file: '01_rani', alt: 'Rani the truck with Sheru on top, ready to roll' },
  { file: '02_sarpanch', alt: 'Zombie Sarpanch charging on his red tractor' },
  { file: '03_govinda', alt: 'The Govinda Pyramid boss climbing tier by tier' },
  { file: '04_dakait', alt: 'Dakait Dhurandhar on his black horse' },
  { file: '05_topchi', alt: 'Topchi Thakur firing his lion-faced cannon' },
  { file: '06_tower', alt: "Building Rani's jugaad tower in the workshop" },
  { file: '07_gang', alt: 'Sheru and the gang riding on the tower' },
  { file: '08_daily', alt: 'Daily challenges and the 7-day streak' },
];

const BOSSES = [
  { file: 'sarpanch', name: 'Zombie Sarpanch', line: 'Rams Rani with his red tractor. Village rules, zombie style.' },
  { file: 'dakait', name: 'Dakait Dhurandhar', line: 'Charges in on a black horse, bandook blazing.' },
  { file: 'topchi', name: 'Topchi Thakur', line: 'Fires a lion-faced cannon from across the desert.' },
  { file: 'govinda', name: 'Govinda Pyramid', line: 'Climbs higher every round. Topple it tier by tier.' },
];

const CITIES = [
  { name: 'Rampur', note: 'Fields, mandis and a night full of bats', icon: 'fas fa-seedling' },
  { name: 'Jaisalmer', note: 'Golden forts, camels and puppet shows gone wrong', icon: 'fas fa-chess-rook' },
  { name: 'Mumbai', note: 'Marine Drive, monsoon rain and festival lights', icon: 'fas fa-city' },
];

const LOOP = [
  {
    icon: 'fas fa-cubes',
    title: 'Build',
    text: "Stack trunks, boris and petis on Rani's back and upgrade each block's HP in the workshop.",
  },
  {
    icon: 'fas fa-fire',
    title: 'Arm',
    text: 'Bolt on chakri saws, mirchi flamers and Diwali rockets. Flyers come out at night, so aim high.',
  },
  {
    icon: 'fas fa-bomb',
    title: 'Blast',
    text: 'Fill your Josh and unleash supers: Mirchi Blast, Rocket Barrage, Chakri Throw and the Patakha bomb.',
  },
];

const STACK = [
  'Unity 6', 'C#', '2D URP', 'IL2CPP · ARM64', 'Android App Bundle', 'Google Mobile Ads',
  'GameAnalytics', 'Play In-App Review', 'Play In-App Updates', 'Offline-first saves',
];

const BUILD_NOTES = [
  {
    title: 'Designed from player data',
    text: 'I watched the first real players in GameAnalytics: new players stacked empty blocks and kept dying in wave 1. I rebuilt the first stage around it with guided tips, a free first saw and a starter gift, then checked every store build against a fresh-save playthrough.',
  },
  {
    title: 'Shipped fast, updated often',
    text: 'From closed testing to production in about three weeks, with 14 store builds along the way, flexible in-app updates so players move to the newest build without leaving the game, and Google’s in-app review card at the proudest moments.',
  },
  {
    title: 'Fair to players',
    text: 'No energy timers and no ads in the middle of a run. Interstitials only appear after a stage clear; every other ad is optional and pays out a reward.',
  },
  {
    title: 'A whole game, end to end',
    text: 'Game design, gameplay code, balancing, UI, art direction, trailer, store listing and live operations: one developer, one truck.',
  },
];

function getInitialTheme(): boolean {
  try {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) return saved === 'true';
  } catch (_) { /* ignore */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function PlayButton({ large = false }: { large?: boolean }): React.JSX.Element {
  return (
    <a
      className={`jt-play${large ? ' jt-play--large' : ''}`}
      href={PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      <i className="fab fa-google-play" aria-hidden="true" />
      <span>
        <small>Get it on</small>
        Google Play
      </span>
    </a>
  );
}

export default function JugaadPage(): React.JSX.Element {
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
    <div className="jt">
      <div className="jt-bunting" aria-hidden="true" />

      <nav className="jt-nav">
        <a className="jt-nav-home" href="/" aria-label="Back to Apoorv Singh's portfolio">
          <img src={logoImg} alt="" />
          <span><i className="fas fa-arrow-left" aria-hidden="true" /> Portfolio</span>
        </a>
        <ul className="jt-nav-links">
          <li><a href="#trailer">Trailer</a></li>
          <li><a href="#play">Gameplay</a></li>
          <li><a href="#bosses">Bosses</a></li>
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
      <header className="jt-hero">
        <div className="jt-hero-text">
          <span className="jt-eyebrow">Android game · Live on Google Play</span>
          <h1 className="jt-title">
            Jugaad Truck <span className="jt-vs">vs</span> <span className="jt-zombies">Zombies</span>
          </h1>
          <p className="jt-tagline">Bas ek truck. Thoda jugaad. Bahut saare zombies.</p>
          <p className="jt-lede">
            Zombies have taken over India, and only one truck can save it: <strong>Rani</strong>, the loudest,
            most colourful truck on the highway. Build a jugaad tower on her back, arm it with desi firepower and
            drive through the horde. HORN OK PLEASE!
          </p>
          <div className="jt-cta">
            <PlayButton />
            <a className="jt-ghost" href="#trailer"><i className="fas fa-play" aria-hidden="true" /> Watch the trailer</a>
          </div>
          <ul className="jt-facts">
            <li><strong>3</strong> cities</li>
            <li><strong>9</strong> stages</li>
            <li><strong>Free</strong> to play</li>
            <li><strong>Offline</strong> play</li>
          </ul>
        </div>
        <div className="jt-hero-art">
          <div className="jt-sunburst" aria-hidden="true" />
          <img src={`${ASSET}/cast/rani_sheru.webp`} alt="Rani the truck with Sheru the dog on top, holding a gulel" width="720" height="560" />
        </div>
      </header>

      {/* Trailer */}
      <section className="jt-section" id="trailer">
        <div className="section-header reveal">
          <span className="section-tag">Trailer</span>
          <h2 className="jt-h2">One truck. Sixty seconds.</h2>
        </div>
        <div className="jt-video reveal">
          <video
            controls
            preload="none"
            playsInline
            poster={`${ASSET}/trailer_poster.webp`}
            src={`${ASSET}/trailer.mp4`}
          >
            Your browser can't play this video.
          </video>
        </div>
      </section>

      {/* Core loop */}
      <section className="jt-section" id="play">
        <div className="section-header reveal">
          <span className="section-tag">Gameplay</span>
          <h2 className="jt-h2">Build. Arm. Blast.</h2>
          <p className="jt-sub">Quick runs of a few minutes, made for phones. Every run earns Sikke for a stronger tower.</p>
        </div>
        <div className="jt-loop">
          {LOOP.map((step, i) => (
            <article className={`jt-card reveal reveal-d${i + 1}`} key={step.title}>
              <span className="jt-card-icon"><i className={step.icon} aria-hidden="true" /></span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>

        <div className="jt-shots-wrap reveal">
          <button className="jt-shots-btn jt-shots-btn--prev" onClick={() => scrollShots(-1)} aria-label="Previous screenshots">
            <i className="fas fa-chevron-left" />
          </button>
          <div className="jt-shots" ref={shotsRef} tabIndex={0} aria-label="Screenshots">
            {SHOTS.map(s => (
              <img key={s.file} src={`${ASSET}/shots/${s.file}.webp`} alt={s.alt} loading="lazy" width="540" height="960" />
            ))}
          </div>
          <button className="jt-shots-btn jt-shots-btn--next" onClick={() => scrollShots(1)} aria-label="Next screenshots">
            <i className="fas fa-chevron-right" />
          </button>
        </div>

        <div className="jt-cities">
          {CITIES.map((c, i) => (
            <div className={`jt-city reveal reveal-d${i + 1}`} key={c.name}>
              <i className={c.icon} aria-hidden="true" />
              <div>
                <h3>{c.name}</h3>
                <p>{c.note}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="jt-note reveal">Every city plays at subah, dopahar and raat, and more cities are on the way.</p>
      </section>

      {/* Bosses */}
      <section className="jt-section" id="bosses">
        <div className="section-header reveal">
          <span className="section-tag">Desi zombie bosses</span>
          <h2 className="jt-h2">Meet the villains</h2>
        </div>
        <div className="jt-bosses">
          {BOSSES.map((b, i) => (
            <article className={`jt-boss reveal reveal-d${(i % 4) + 1}`} key={b.file}>
              <div className="jt-boss-art">
                <img src={`${ASSET}/cast/${b.file}.webp`} alt={b.name} loading="lazy" />
              </div>
              <h3>{b.name}</h3>
              <p>{b.line}</p>
            </article>
          ))}
        </div>
        <div className="jt-gang reveal">
          <img src={`${ASSET}/cast/gang.webp`} alt="Sheru, Bunty and Totaram, the gang" loading="lazy" />
          <div>
            <h3>And the good guys</h3>
            <p>
              Sheru the dog rides on top of the tower with his gulel, backed by Bunty and Totaram. Level them up in
              <strong> Rani ka Garage</strong>, which has 15 permanent upgrade lines, and keep a daily streak going for
              bigger rewards.
            </p>
          </div>
        </div>
      </section>

      {/* Behind the build */}
      <section className="jt-section" id="build">
        <div className="section-header reveal">
          <span className="section-tag">Behind the build</span>
          <h2 className="jt-h2">Made by one developer</h2>
          <p className="jt-sub">Designed, coded and shipped by me under <strong>BiggBee Studios</strong>.</p>
        </div>
        <div className="jt-notes">
          {BUILD_NOTES.map((n, i) => (
            <article className={`jt-card reveal reveal-d${(i % 4) + 1}`} key={n.title}>
              <h3>{n.title}</h3>
              <p>{n.text}</p>
            </article>
          ))}
        </div>
        <ul className="jt-stack reveal" aria-label="Tech stack">
          {STACK.map(t => <li key={t}>{t}</li>)}
        </ul>
      </section>

      {/* Final CTA */}
      <section className="jt-final reveal">
        <img src={`${ASSET}/icon.png`} alt="Jugaad Truck vs Zombies app icon" width="112" height="112" />
        <h2 className="jt-h2">Rani is waiting. HORN OK PLEASE!</h2>
        <p>Free on Android. Plays offline.</p>
        <PlayButton large />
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
