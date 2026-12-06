import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Section from '../../Components/Common/Section';
import SectionHeading from '../../Components/Common/SectionHeading';
import Reveal from '../../Components/Common/Reveal';
import ProjectIllustration from '../../Components/Common/ProjectIllustration';
import Icon from '../../Components/Common/Icon';
import { caseStudies, moreWork, type CaseStudy, type SmallProject } from '../../data/profile';
import styles from './Projects.module.css';

const Tags: React.FC<{ stack: string[]; label: string }> = ({ stack, label }) => (
  <ul aria-label={label} className={`tags ${styles.tags}`}>
    {stack.map((tech) => (
      <li key={tech} className="tag">
        {tech}
      </li>
    ))}
  </ul>
);

// Heading levels shift up by one on /projects, where the section title is the page's h1
type Level = 'h2' | 'h3';

// One featured project: the workflow illustration, then kind, title, summary, stack and the case study link
const CaseStudyArticle: React.FC<{ study: CaseStudy; level: Level }> = ({ study, level: Heading }) => {
  const titleId = `case-${study.slug}`;
  return (
    <article aria-labelledby={titleId} className={styles.project}>
      <ProjectIllustration illustration={study.illustration} compact />

      <div className={styles.details}>
        <p className={styles.kind}>{study.kind}</p>
        <Heading id={titleId} className={`serif ${styles.title}`}>
          {study.title}
        </Heading>
        <p className={styles.description}>{study.outcome ?? study.problem}</p>
        <Tags stack={study.stack.slice(0, 4)} label="Key technologies" />
        <Link prefetch={false} href={`/projects/${study.slug}`} className={styles.caseLink}>
          Read case study
          <span className="visually-hidden"> for {study.title}</span>
          <Icon name="arrowRight" size={18} />
        </Link>
      </div>
    </article>
  );
};

const SmallProjectArticle: React.FC<{ project: SmallProject; level: Level }> = ({ project, level: Heading }) => (
  <article className={`${styles.smallProject} ${project.screenshot ? styles.withScreenshot : ''}`}>
    <div>
      <p className={styles.kind}>{project.kind}</p>
      <Heading className={`serif ${styles.title}`}>{project.title}</Heading>
      <p className={styles.description}>{project.description}</p>
      <div className={styles.actions}>
        {project.links.length === 0 ? (
          <p className={styles.private}>
            <Icon name="lock" size={14} />
            Office project · private
          </p>
        ) : (
          project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title}: ${link.label} (opens in a new tab)`}
              className="btn btn-outline"
            >
              {link.label}
            </a>
          ))
        )}
      </div>
      <Tags stack={project.stack} label={`${project.title} tech stack`} />
    </div>
    {project.screenshot && (
      <figure className={styles.screenshot}>
        <a href={project.screenshot.image.src} target="_blank" rel="noopener noreferrer">
          <Image
            src={project.screenshot.image}
            alt={project.screenshot.alt}
            sizes="(max-width: 599px) calc(100vw - 80px), (max-width: 849px) calc(100vw - 120px), (max-width: 1288px) 60vw, 740px"
          />
          <span className="visually-hidden"> (opens full-size screenshot in a new tab)</span>
        </a>
        <figcaption>{project.screenshot.caption}</figcaption>
      </figure>
    )}
  </article>
);

// The full Projects page also includes smaller builds and personal projects.
const Projects: React.FC<{ standalone?: boolean }> = ({ standalone = false }) => {
  const level: Level = standalone ? 'h2' : 'h3';
  return (
    <Section id="work" tone="deep" first={standalone} className={styles.work}>
      <SectionHeading
        as={standalone ? 'h1' : 'h2'}
        title={standalone ? 'Projects' : 'Selected work'}
        align="center"
        subtitle="Four production apps I helped ship at Codebucket Solutions."
      />

      <div className={styles.list}>
        {caseStudies.map((study) => (
          <Reveal key={study.slug}>
            <CaseStudyArticle study={study} level={level} />
          </Reveal>
        ))}
      </div>

      {standalone && (
        <section className={styles.more} aria-labelledby="more-projects">
          <SectionHeading id="more-projects" title="More projects" />
          <div className={`${styles.list} ${styles.moreList}`}>
            {moreWork.map((project) => (
              <Reveal key={project.title} className={project.screenshot ? styles.wide : undefined}>
                <SmallProjectArticle project={project} level="h3" />
              </Reveal>
            ))}
          </div>
        </section>
      )}
      {!standalone && (
        <div className={styles.moreAction}>
          <Link prefetch={false} href="/projects" className="btn btn-outline btn-lg">
            View all projects
            <Icon name="arrowRight" size={20} className="nudge-right" />
          </Link>
        </div>
      )}
    </Section>
  );
};

export default Projects;
