'use client';

import React, { useSyncExternalStore } from 'react';
import Icon from '../Common/Icon';
import styles from './BackToTop.module.css';

const subscribe = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
};

const BackToTop: React.FC = () => {
  const visible = useSyncExternalStore(subscribe, () => window.scrollY > 900, () => false);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => {
        window.scrollTo({ top: 0 });
        document.getElementById('main-content')?.focus({ preventScroll: true });
      }}
      className={styles.button}
    >
      <Icon name="arrowUp" />
    </button>
  );
};

export default BackToTop;
