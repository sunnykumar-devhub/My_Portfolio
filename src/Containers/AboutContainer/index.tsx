import React from 'react';
import Image from 'next/image';
import Section from '../../Components/Common/Section';
import SectionHeading from '../../Components/Common/SectionHeading';
import Reveal from '../../Components/Common/Reveal';
import { certifications, education, profile } from '../../data/profile';
import portrait from '../../../public/sunny.jpg';
import styles from './About.module.css';

// Bold first sentence, then the rest of the paragraph (first paragraph only)
const LeadIn: React.FC<{ text: string; bold: boolean }> = ({ text, bold }) => {
  const split = text.indexOf('. ');
  if (!bold || split === -1) return <p className={styles.paragraph}>{text}</p>;
  return (
    <p className={styles.paragraph}>
      <strong>{text.slice(0, split + 1)}</strong>
      {text.slice(split + 1)}
    </p>
  );
};

const About: React.FC<{ standalone?: boolean }> = ({ standalone = false }) => {
  // One level below the section title, which is the page's h1 on /about
  const SubHeading = standalone ? 'h2' : 'h3';
  return (
    <Section id="about" first={standalone} className={styles.about}>
      <div className={styles.grid}>
        <div>
          <SectionHeading
            as={standalone ? 'h1' : 'h2'}
            title="Hey, I’m Sunny."
            lead="I’m a front end software engineer who starts from the workflow, not the screen: who uses the product, and what they need to get done."
          />

          <Reveal>
            {profile.about.map((paragraph, i) => (
              <LeadIn key={paragraph} text={paragraph} bold={i === 0} />
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className={styles.photo}>
            {/* Static import: Next knows the size, adds a blur placeholder and serves AVIF/WebP at the width needed */}
            <Image
              src={portrait}
              alt="Portrait of Sunny Kumar"
              fill
              placeholder="blur"
              sizes="(max-width: 899px) 280px, (max-width: 1150px) 35vw, 396px"
              style={{ objectFit: 'cover', objectPosition: '50% 25%' }}
            />
          </div>
        </Reveal>
        <Reveal className={styles.facts}>
          <div>
            <SubHeading className="label">Education</SubHeading>
            <p className={styles.strong}>{education.degree}</p>
            <p className={styles.secondary}>
              {education.school} · {education.university}
            </p>
            <p className={styles.secondary}>
              {education.start} – {education.end} · {education.detail}
            </p>
          </div>
          <div>
            <SubHeading className="label">Certifications</SubHeading>
            <ul className={styles.certs}>
              {certifications.map((cert) => (
                <li key={cert.name}>
                  <p className={styles.strong}>{cert.name}</p>
                  <p className={styles.secondary}>
                    {cert.issuer} · {cert.date}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};

export default About;
