'use client';

import React, { useEffect } from 'react';
import styles from './Toast.module.css';

type Props = {
  message: string | null;
  tone?: 'success' | 'error';
  onDone: () => void;
  // How long the message stays up, in ms. Errors stay until dismissed by default, because they usually
  // ask the visitor to do something (copy the address, email instead) and need time to be read.
  duration?: number | null;
};

// Small status message at the bottom of the screen. The live region is always in the DOM, so screen readers
// announce the message when it appears.
const Toast: React.FC<Props> = ({ message, tone = 'success', onDone, duration }) => {
  const visibleFor = duration === undefined ? (tone === 'error' ? null : 4000) : duration;

  useEffect(() => {
    if (!message || visibleFor === null) return;
    const id = window.setTimeout(onDone, visibleFor);
    return () => window.clearTimeout(id);
  }, [message, visibleFor, onDone]);

  return (
    <div role="status" aria-live="polite" className={styles.region}>
      {message && (
        <div className={`${styles.toast} ${tone === 'error' ? styles.error : ''}`}>
          {message}
          <button type="button" onClick={onDone} className={styles.close} aria-label="Dismiss">
            ×
          </button>
        </div>
      )}
    </div>
  );
};

export default Toast;
