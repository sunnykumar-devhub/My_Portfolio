import React from 'react';
import Section from '../../Components/Common/Section';
import SectionHeading from '../../Components/Common/SectionHeading';
import Reveal from '../../Components/Common/Reveal';
import BulletList from '../../Components/Common/BulletList';
import Icon from '../../Components/Common/Icon';
import { RESUME_FILENAME, RESUME_URL } from '../../config/site';
import { education, experience } from '../../data/profile';
import styles from './Experience.module.css';

type Entry = {
  title: string;
  org: string;
  // ISO "2025-06" (month) or "2021" (year); no end means the role is current
  start: string;
  end?: string;
  kind: 'work' | 'school';
  points?: string[];
  text?: string;
};

// Roles, newest first, then the degree
const entries: Entry[] = [
  ...experience.map<Entry>((role) => ({
    title: role.title,
    org: `${role.company} · ${role.type}`,
    start: role.start,
    end: role.end,
    kind: 'work',
    points: role.points,
  })),
  {
    title: education.degree,
    org: `${education.school} · ${education.university}`,
    start: education.start,
    end: education.end,
    kind: 'school',
    text: education.detail,
  },
];

const NodeIcon: React.FC<{ kind: Entry['kind'] }> = ({ kind }) => (
  <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
    {kind === 'work' ? (
      <>
        <rect x="3" y="7" width="18" height="13" rx="1.5" />
        <path d="M9 7V5h6v2M3 12h18" />
      </>
    ) : (
      <>
        <path d="M2 9l10-5 10 5-10 5-10-5z" />
        <path d="M6 11v5c2 2 10 2 12 0v-5" />
      </>
    )}
  </svg>
);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2025-06" → "Jun 2025", "2021" → "2021"
const formatDate = (iso: string) => {
  const [year, month] = iso.split('-');
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
};

const Dates: React.FC<{ entry: Entry; className: string }> = ({ entry, className }) => (
  <p className={className}>
    <time dateTime={entry.start}>{formatDate(entry.start)}</time> –{' '}
    {entry.end ? <time dateTime={entry.end}>{formatDate(entry.end)}</time> : 'Present'}
  </p>
);

// Centre-line timeline: cards alternate sides on desktop, with the dates opposite each card.
// On phones the line runs down the left and the dates sit inside each card.
const Experience: React.FC = () => {
  return (
    <>
      <Section id="experience" tone="dusk">
        <SectionHeading
          align="center"
          title="Experience"
          subtitle="From internship to Software Development Engineer I at Codebucket Solutions, building frontends for enterprise products in education, government and marketing."
        />

        <ol className={styles.timeline}>
          {entries.map((entry, i) => (
            <li key={entry.title} className={`${styles.entry} ${i % 2 ? styles.right : styles.left}`}>
              <Reveal className={styles.card}>
                <Dates entry={entry} className={styles.cardDate} />
                <h3 className={styles.title}>{entry.title}</h3>
                <p className={styles.org}>{entry.org}</p>
                {entry.points && <BulletList items={entry.points} />}
                {entry.text && <p className={styles.text}>{entry.text}</p>}
              </Reveal>
              <span aria-hidden className={styles.node}>
                <NodeIcon kind={entry.kind} />
              </span>
              <Dates entry={entry} className={styles.date} />
            </li>
          ))}
        </ol>
      </Section>

      {RESUME_URL && (
        <a href={RESUME_URL} download={RESUME_FILENAME} className="band-link">
          Download my full résumé
          <Icon name="download" size={20} />
        </a>
      )}
    </>
  );
};

export default Experience;
