import React from 'react';
import Reveal from './Reveal';
import styles from './SectionHeading.module.css';

type Props = {
  title: React.ReactNode;
  // Lead line under the title, before the teal rule
  lead?: React.ReactNode;
  // Paragraph under the rule (centered headings use it as an intro)
  subtitle?: React.ReactNode;
  // Render the title as the page's h1 (standalone pages) instead of a section h2
  as?: 'h1' | 'h2';
  align?: 'start' | 'center';
  id?: string;
};

// Serif section title with a short teal rule beneath it
const SectionHeading: React.FC<Props> = ({ title, lead, subtitle, as: Heading = 'h2', align = 'start', id }) => (
  <Reveal>
    <div className={`${styles.wrap} ${align === 'center' ? styles.center : ''}`}>
      <Heading id={id} className={`serif ${styles.title}`}>
        {title}
      </Heading>
      {lead && <p className={styles.lead}>{lead}</p>}
      <span aria-hidden className={`rule ${styles.rule}`} />
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  </Reveal>
);

export default SectionHeading;
