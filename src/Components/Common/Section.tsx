import React from 'react';
import styles from './Section.module.css';

type SectionProps = {
  id?: string;
  // Background: midnight navy (default), deepest navy, or a lighter navy fading down like the sky after dusk
  tone?: 'default' | 'deep' | 'dusk';
  // First section of a standalone page: room for the name link above it, and reveals play on load
  first?: boolean;
  className?: string;
  children: React.ReactNode;
};

// Standard section wrapper: consistent vertical rhythm, full-bleed background
const Section: React.FC<SectionProps> = ({ id, tone = 'default', first, className, children }) => (
  <section
    id={id}
    tabIndex={id ? -1 : undefined}
    data-first={first ? '' : undefined}
    className={[styles.section, styles[tone], first && styles.first, className].filter(Boolean).join(' ')}
  >
    <div className="container">{children}</div>
  </section>
);

export default Section;
