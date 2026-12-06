import React from 'react';
import { profile } from '../../data/profile';
import styles from './Hero.module.css';

// Opening sequence, after v2.brittanychiang.com: a line of light draws out under the name, the name
// rises out of it word by word while the role drops down out of it, then the line retracts. The intro,
// the mountains and the scroll cue settle in after. Pure CSS, so it also plays without JavaScript;
// reduced motion jumps straight to the end state.
const words = profile.name.split(' ');

const Hero: React.FC = () => (
  <section id="hero" aria-labelledby="hero-title" className={`sky ${styles.hero}`}>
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
        <p className={`${styles.role} ${styles.drop}`}>Frontend Developer · {profile.company}</p>
      </div>
      <p className={styles.intro}>{profile.intro}</p>
    </div>

    <svg aria-hidden viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" className={styles.ridge}>
      <path
        className={styles.ridgeBack}
        d="M0 160 L90 132 L170 150 L260 104 L330 128 L420 92 L500 120 L590 84 L640 98 L720 60 L790 96 L860 78 L950 118 L1040 70 L1110 52 L1180 88 L1260 76 L1340 110 L1440 96 V220 H0 Z"
        fill="rgba(8, 24, 64, 0.35)"
      />
      <path
        className={styles.ridgeFront}
        d="M0 196 L120 170 L210 184 L330 150 L420 172 L520 146 L610 170 L700 158 L800 180 L900 150 L1010 176 L1120 142 L1220 168 L1330 150 L1440 172 V220 H0 Z"
        fill="rgba(6, 16, 44, 0.55)"
      />
    </svg>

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
  </section>
);

export default Hero;
