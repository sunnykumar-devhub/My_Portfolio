import React from 'react';
import { profile } from '../../data/profile';
import styles from './Hero.module.css';
import HeroScene from './HeroScene';

// CSS handles the opening sequence; HeroScene adds pointer-driven depth.
// Reduced-motion visitors get a stationary scene with all content visible.
const words = profile.name.split(' ');

const Hero: React.FC = () => (
  <HeroScene>
    <div className={`container ${styles.content}`}>
      <h1 id="hero-title" className={`serif ${styles.title}`}>
        <span className={styles.clip}>
          {words.map((word, i) => (
            <React.Fragment key={word}>
              {i > 0 && ' '}
              <span className={styles.word} style={{ animationDelay: `${0.7 + i * 0.12}s` }}>
                {word}
              </span>
            </React.Fragment>
          ))}
        </span>
      </h1>
      <div className={styles.clip}>
        <p className={`${styles.role} ${styles.drop}`}>Front End Software Engineer</p>
      </div>
      <p className={styles.intro}>{profile.intro}</p>
    </div>

    <div className={styles.geometry} aria-hidden="true">
      <div className={styles.orbit} />
      <div className={styles.crystalPosition}>
        <div className={styles.crystal}>
          {['front', 'back', 'left', 'right', 'top', 'bottom'].map((face) => (
            <span key={face} className={`${styles.face} ${styles[face]}`} />
          ))}
        </div>
      </div>
      <div className={styles.satellite} />
    </div>
    <div className={styles.atmosphere} aria-hidden="true">
      <div className={styles.aurora} />
      <div className={styles.moon} />
      <div className={styles.horizon} />
    </div>
    <svg aria-hidden="true" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" className={styles.ridge}>
      <defs>
        <linearGradient id="hero-far" x2="0" y2="1">
          <stop stopColor="#7589af" /><stop offset="1" stopColor="#243d66" />
        </linearGradient>
        <linearGradient id="hero-near" x2="0.8" y2="1">
          <stop stopColor="#284e66" /><stop offset="1" stopColor="#091724" />
        </linearGradient>
        <linearGradient id="hero-lit" x2="1" y2="1">
          <stop stopColor="#83b5b6" stopOpacity=".65" /><stop offset="1" stopColor="#28415d" stopOpacity=".1" />
        </linearGradient>
        <linearGradient id="hero-water" x2="0" y2="1">
          <stop stopColor="#7fc3cf" stopOpacity=".3" /><stop offset="1" stopColor="#0b1b30" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className={styles.ridgeBack}>
        <path d="M0 300 100 245 180 266 330 110 435 238 520 206 650 282 810 155 900 225 1010 92 1150 232 1260 188 1440 285V520H0Z" fill="url(#hero-far)" />
        <path d="m180 266 150-156-37 155 142-27-105-128 34 84-34-20-33 42-14-4Zm630-111 90 70-63-21Zm90 70 110-133-28 145 168-5-140-140 40 98-39-18-32 39-15-9Z" fill="url(#hero-lit)" />
        <path d="m330 110 34 84-34-20-33 42-14-4Zm680-18 40 98-39-18-32 39-15-9Z" fill="#d3e6eb" fillOpacity=".65" />
      </g>
      <path d="M0 378Q280 325 530 366T1000 353T1440 365V520H0Z" fill="url(#hero-water)" />
      <g className={styles.ridgeFront}>
        <path d="M0 280 140 315 285 257 470 360 575 397 440 445 0 495Z" fill="url(#hero-near)" />
        <path d="m0 280 140 35 145-58-95 93 280 10-185-103 44 72-81-11-58 32L0 330Z" fill="url(#hero-lit)" opacity=".5" />
        <path d="M1440 255 1310 289 1215 245 1080 341 900 398 1090 438 1440 480Z" fill="url(#hero-near)" />
        <path d="m1440 255-130 34-95-44-135 96 146-49 57 26 27-29 130 19Z" fill="url(#hero-lit)" opacity=".55" />
        <path d="M0 453 170 421 370 472 530 460 700 510 960 474 1150 443 1290 421 1440 447V520H0Z" fill="#081522" />
      </g>
    </svg>
    <div className={styles.mist} aria-hidden="true" />

    <a href="#about" className={styles.cue} aria-label="Learn more about Sunny Kumar">
      <svg className={styles.cueIcon} aria-hidden="true" viewBox="0 0 36 36" width="34" height="34" fill="none">
        <path d="m4 28 8-9 4 4 7-9 9 14H4Z" fill="currentColor" fillOpacity=".14" />
        <path
          d="m4 28 8-9 4 4 7-9 9 14M8 28h20"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M14 5c0 3 2 5 5 5-3 0-5 2-5 5 0-3-2-5-5-5 3 0 5-2 5-5Z" fill="currentColor" />
      </svg>
      <span className={styles.cueLabel} aria-hidden="true">
        Learn more
        <svg viewBox="0 0 36 22" width="36" height="22" fill="none">
          <path d="m2 3 16 16L34 3" stroke="currentColor" strokeWidth="2" />
        </svg>
      </span>
    </a>
  </HeroScene>
);

export default Hero;
