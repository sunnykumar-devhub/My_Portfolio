import React from 'react';
import Image from 'next/image';
import workspace from '../../../public/services/workspace.webp';
import Section from '../../Components/Common/Section';
import SectionHeading from '../../Components/Common/SectionHeading';
import Reveal from '../../Components/Common/Reveal';
import { services, type ServiceIcon } from '../../data/profile';
import styles from './Services.module.css';

// Thin line icons, drawn for this section (stroke inherits the text colour)
const icons: Record<ServiceIcon, React.ReactNode> = {
  code: (
    <>
      <rect x="3" y="7" width="34" height="26" rx="2" />
      <path d="M3 12h34" />
      <path d="M15 18l-4 4 4 4M25 18l4 4-4 4M22 17l-4 10" />
    </>
  ),
  form: (
    <>
      <rect x="7" y="4" width="26" height="32" rx="2" />
      <path d="M12 11h16M12 18h16M12 25h9" />
      <path d="M23 29l3 3 6-7" />
    </>
  ),
  layers: (
    <>
      <path d="M20 5L4 13l16 8 16-8-16-8z" />
      <path d="M4 20l16 8 16-8M4 27l16 8 16-8" />
    </>
  ),
  roles: (
    <>
      <circle cx="14" cy="13" r="5" />
      <path d="M5 32c0-5 4-9 9-9s9 4 9 9" />
      <circle cx="28" cy="15" r="4" />
      <path d="M25 24c1-.6 2-.9 3-.9 4 0 7 3.3 7 7.9" />
    </>
  ),
};

const Services: React.FC = () => (
  <Section id="services" tone="deep" className={styles.section}>
    <div className={styles.backdrop} aria-hidden="true">
      <Image src={workspace} alt="" fill sizes="100vw" />
    </div>
    <SectionHeading title="What I do" />
    <ul className={styles.grid}>
      {services.map((service, i) => (
        <li key={service.title} className={styles.item}>
          <Reveal delay={(i % 2) * 0.08}>
            <h3 className={styles.title}>
              <svg
                aria-hidden
                viewBox="0 0 40 40"
                width="40"
                height="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={styles.icon}
              >
                {icons[service.icon]}
              </svg>
              {service.title}
            </h3>
            <p className={styles.text}>{service.text}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  </Section>
);

export default Services;
