import React from 'react';
import Link from 'next/link';
import styles from './Logo.module.css';

// The name in the display serif, linking home (shown top-left on pages other than home)
// (prefetch off: the home page is either already loaded or one small fetch away)
const Logo: React.FC = () => (
  <Link prefetch={false} href="/" aria-label="Sunny Kumar, home" className={`serif ${styles.logo}`}>
    Sunny Kumar
  </Link>
);

export default Logo;
