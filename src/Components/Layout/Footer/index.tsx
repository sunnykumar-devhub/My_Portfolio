import SocialLinks from '../../Common/SocialLinks';
import { profile } from '../../../data/profile';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.social}>
          <SocialLinks ids={['email', 'x', 'github', 'linkedin']} />
        </div>
        <p className={styles.copy}>
          © {new Date().getFullYear()} {profile.name} · {profile.city}, {profile.country}
        </p>
        <p className={styles.credit}>
          Layout inspired by{' '}
          <a href="https://v2.brittanychiang.com" target="_blank" rel="noopener noreferrer" className="prose-link">
            Brittany Chiang&apos;s v2 portfolio
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
