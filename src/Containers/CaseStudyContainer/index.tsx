import React from 'react';
import Link from 'next/link';
import Icon from '../../Components/Common/Icon';
import BulletList from '../../Components/Common/BulletList';
import ProjectIllustration from '../../Components/Common/ProjectIllustration';
import { caseStudies, type CaseStudy } from '../../data/profile';
import styles from './CaseStudy.module.css';

// Shared template for /projects/[slug]: a short night-sky header with the title, the workflow sketch and
// facts, then the problem, what I built and the outcome, ending with a band through to the next project.
const CaseStudyContainer: React.FC<{ study: CaseStudy }> = ({ study }) => {
  const index = caseStudies.findIndex((item) => item.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article aria-labelledby="case-title">
      <header className={`sky ${styles.header}`}>
        <div className="container">
          <Link prefetch={false} href="/#work" className={styles.back}>
            <Icon name="arrowLeft" size={18} />
            Selected work
          </Link>
          <p className={styles.kicker}>{study.kind}</p>
          <h1 id="case-title" className={`serif ${styles.title}`}>
            {study.title}
          </h1>
        </div>
      </header>

      <div className={`container ${styles.intro}`}>
        <ProjectIllustration illustration={study.illustration} />

        <dl className={styles.facts}>
          <div>
            <dt className="label">Built for</dt>
            <dd className={styles.roles}>{study.roles.join(', ')}</dd>
          </div>
          <div>
            <dt className="label">Stack</dt>
            <dd>
              <ul className="tags">
                {study.stack.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className="label">Where</dt>
            <dd className={styles.private}>
              <Icon name="lock" size={15} />
              Built at Codebucket Solutions · code and screens are private
            </dd>
          </div>
        </dl>
      </div>

      <div className={`container ${styles.body}`}>
        <section aria-labelledby="problem" className={styles.section}>
          <h2 id="problem" className="serif">
            The problem
          </h2>
          <span aria-hidden className="rule" />
          <p className={styles.lede}>{study.problem}</p>
        </section>

        <section aria-labelledby="built" className={styles.section}>
          <h2 id="built" className="serif">
            What I built
          </h2>
          <span aria-hidden className="rule" />
          <BulletList items={study.built} />
        </section>

        {study.outcome && (
          <section aria-labelledby="outcome" className={styles.section}>
            <h2 id="outcome" className="serif">
              Outcome
            </h2>
            <span aria-hidden className="rule" />
            <p className={styles.outcome}>{study.outcome}</p>
          </section>
        )}

        <Link prefetch={false} href="/#work" className={styles.backBottom}>
          <Icon name="arrowLeft" size={18} />
          Back to selected work
        </Link>
      </div>

      <nav aria-label="More case studies">
        <Link prefetch={false} href={`/projects/${next.slug}`} className="band-link">
          Next project: {next.title}
          <Icon name="arrowRight" size={20} />
        </Link>
      </nav>
    </article>
  );
};

export default CaseStudyContainer;
