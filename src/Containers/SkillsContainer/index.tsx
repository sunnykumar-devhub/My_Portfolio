import React from 'react';
import Section from '../../Components/Common/Section';
import SectionHeading from '../../Components/Common/SectionHeading';
import Reveal from '../../Components/Common/Reveal';
import Icon from '../../Components/Common/Icon';
import { skillGroups } from '../../data/profile';
import styles from './Skills.module.css';

const Skills: React.FC<{ standalone?: boolean }> = ({ standalone = false }) => {
  const GroupHeading = standalone ? 'h2' : 'h3';
  return (
    <Section id="skills" tone="default" first={standalone}>
      <SectionHeading as={standalone ? 'h1' : 'h2'} title="Skills" />

      <div className={styles.grid}>
        {skillGroups.map((group) => (
          <Reveal key={group.title} className={styles.group}>
            <GroupHeading className={styles.title}>{group.title}</GroupHeading>
            <ul className={styles.list}>
              {group.skills.map((skill) => (
                <li key={skill} className={styles.skill}>
                  <Icon name="check" size={16} className={styles.check} />
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
