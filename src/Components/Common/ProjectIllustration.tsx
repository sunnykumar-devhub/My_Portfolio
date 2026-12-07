import React from 'react';
import type { CaseStudy } from '../../data/profile';
import styles from './ProjectIllustration.module.css';

// A stylised sketch of one workflow in the product, drawn in HTML and CSS: a desktop window with the steps,
// a dialog tracking progress and a phone with the summary, overlapping like a screenshot collage.
// The real screens are confidential, so nothing here is an actual screenshot. Decorative: the same
// information is in the text beside it, so screen readers skip it.
const ProjectIllustration: React.FC<{ illustration: CaseStudy['illustration']; compact?: boolean }> = ({
  illustration,
  compact = false,
}) => compact ? (
  <figure className={`${styles.cover} ${styles[illustration.tone]}`}>
    <figcaption>{illustration.title}</figcaption>
    <ol className={styles.flow}>
      {illustration.steps.map((step) => <li key={step}>{step}</li>)}
    </ol>
  </figure>
) : (
  <div aria-hidden className={styles.frame}>
    <div className={`${styles.panel} ${styles[illustration.tone]}`}>
      <div className={styles.desktop}>
        <div className={styles.bar}>
          <span className={styles.ring} />
          {illustration.title}
          <span className={styles.barButton}>Save draft</span>
        </div>
        <div className={styles.body}>
          {(
            <div className={styles.sidebar}>
              {illustration.steps.map((step) => (
                <span key={step} className={styles.navLine} />
              ))}
            </div>
          )}
          <ol className={styles.steps}>
            {illustration.steps.map((step, i) => (
              <li key={step} className={styles.step}>
                <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>
                {step}
                <span className={styles.field} />
                <span className={`${styles.field} ${styles.short}`} />
              </li>
            ))}
          </ol>
        </div>
      </div>

      {(
        <>
          <div className={styles.dialog}>
            <p className={styles.dialogTitle}>Progress</p>
            <ol className={styles.progress}>
              {illustration.steps.map((step, i) => (
                <li key={step} className={i < 2 ? styles.done : undefined}>
                  <span className={styles.tick} />
                  {step}
                </li>
              ))}
            </ol>
            <div className={styles.meter}>
              <span className={styles.meterFill} />
            </div>
            <p className={styles.meterText}>2 of {illustration.steps.length} steps done</p>
          </div>

          <div className={styles.phone}>
            <p className={styles.phoneBar}>{illustration.title}</p>
            <p className={styles.phoneText}>{illustration.caption}</p>
            <span className={styles.phoneLine} />
            <span className={`${styles.phoneLine} ${styles.short}`} />
            <span className={styles.phoneLine} />
            <span className={styles.phoneButton}>Continue</span>
          </div>
        </>
      )}

      <p className={styles.note}>Workflow illustration</p>
    </div>
  </div>
);

export default ProjectIllustration;
