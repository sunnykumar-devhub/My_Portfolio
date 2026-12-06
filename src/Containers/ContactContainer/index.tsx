import React from 'react';
import Section from '../../Components/Common/Section';
import SectionHeading from '../../Components/Common/SectionHeading';
import Reveal from '../../Components/Common/Reveal';
import LocalTime from '../../Components/Common/LocalTime';
import SocialIcon from '../../Components/Common/SocialIcon';
import CopyEmailButton from './CopyEmailButton';
import ContactForm from './ContactForm';
import { WEB3FORMS_KEY } from '../../config/site';
import { getSocialLink, profile } from '../../data/profile';
import styles from './Contact.module.css';

const email = getSocialLink('email');
const linkedin = getSocialLink('linkedin');
const github = getSocialLink('github');

const Contact: React.FC<{ standalone?: boolean }> = ({ standalone = false }) => {
  const hasForm = Boolean(WEB3FORMS_KEY);

  return (
    <Section id="contact" tone="deep" first={standalone} className={styles.contact}>
      <SectionHeading
        as={standalone ? 'h1' : 'h2'}
        align="center"
        title="Get in touch"
        subtitle={
          <>
            Hiring for a frontend role, or have a project in mind? Email is the quickest way to reach me. I&apos;m in{' '}
            {profile.city}, {profile.country}, where it&apos;s{' '}
            <span className={styles.time}>
              <LocalTime />
            </span>{' '}
            right now.
          </>
        }
      />

      <Reveal>
        <div className={styles.email}>
          <a href={email.href} className={styles.emailLink}>
            {/* On narrow phones the address wraps after the @, not in the middle of the domain */}
            {email.handle.split('@')[0]}@<wbr />
            {email.handle.split('@')[1]}
          </a>
          <CopyEmailButton />
        </div>

        <ul className={styles.links}>
          {[linkedin, github].map((link) => (
            <li key={link.id}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <SocialIcon id={link.id} />
                {link.label}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>

        {hasForm && <ContactForm level={standalone ? 'h2' : 'h3'} />}
      </Reveal>
    </Section>
  );
};

export default Contact;
