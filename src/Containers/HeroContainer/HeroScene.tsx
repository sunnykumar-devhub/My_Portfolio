'use client';

import { useEffect, useRef, type ReactNode, type PointerEvent } from 'react';
import styles from './Hero.module.css';

export default function HeroScene({ children }: { children: ReactNode }) {
  const frame = useRef<number | null>(null);

  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
  }, []);

  function move(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = event.currentTarget;
    const bounds = target.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      target.style.setProperty('--scene-x', `${x}`);
      target.style.setProperty('--scene-y', `${y}`);
      frame.current = null;
    });
  }

  function reset(event: PointerEvent<HTMLElement>) {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    event.currentTarget.style.setProperty('--scene-x', '0');
    event.currentTarget.style.setProperty('--scene-y', '0');
  }

  return (
    <section id="hero" aria-labelledby="hero-title" className={`sky ${styles.hero}`} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
      {children}
    </section>
  );
}
