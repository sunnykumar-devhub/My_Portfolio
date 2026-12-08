import Image from 'next/image';
import portrait from '../../../public/sunny.jpg';
import Icon from '../../Components/Common/Icon';
import { RESUME_FILENAME, RESUME_URL } from '../../config/site';
import { profile } from '../../data/profile';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className={styles.hero}>
      <div className={`container ${styles.layout}`}>
        <div>
          <p className={styles.role}>Frontend software engineer</p>
          <h1 id="hero-title" className={`serif ${styles.title}`}>{profile.name}<span aria-hidden="true">.</span></h1>
          <p className={styles.intro}>{profile.intro}</p>
          <div className={styles.actions}>
            <a href="#work" className={styles.primary}>Explore my work <Icon name="arrowDown" size={18} /></a>
            {RESUME_URL && (
              <a href={RESUME_URL} download={RESUME_FILENAME} className={styles.secondary}>
                Download résumé <Icon name="download" size={18} />
              </a>
            )}
            <a href="#contact" className={styles.secondary}>Get in touch <Icon name="arrowRight" size={18} /></a>
          </div>
        </div>
        <div className={styles.photo}>
          <Image
            src={portrait}
            alt={profile.name}
            loading="eager"
            fetchPriority="high"
            fill
            sizes="(max-width: 699px) 88vw, (max-width: 1200px) 38vw, 425px"
          />
        </div>
      </div>
    </section>
  );
}
