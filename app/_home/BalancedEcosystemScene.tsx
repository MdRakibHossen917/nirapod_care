'use client';

import { useEffect, useId, useRef, useState } from 'react';
import styles from './BalancedEcosystemScene.module.css';

const ORBIT_PATH = 'M324 122 C471 65 720 85 686 211 C653 343 462 485 275 494 C88 503 24 465 83 350 C112.5 292.5 177 179 324 122 Z';
const features = [
  { title: 'Book Care', text: 'Choose the right service for your loved one.', icon: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18m-9 3v5m-2.5-2.5h5"/></> },
  { title: 'Get Updates', text: 'Track care progress and booking status.', icon: <path d="M2 12h5l3-8 4 16 3-8h5"/> },
  { title: 'Manage Family', text: 'Keep profiles and relationships in one place.', icon: <><circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-17a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v3"/></> },
  { title: 'Review Activity', text: 'See recent actions and stay informed.', icon: <><rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="M9 11h6m-6 4h6"/></> },
];
const particles = [
  { radius: 1.8, opacity: .3, offset: .21, fill: '#b1ffe3' },
  { radius: 2.6, opacity: .5, offset: .14, fill: '#b1ffe3' },
  { radius: 3.3, opacity: .72, offset: .07, fill: '#b1ffe3' },
  { radius: 4.6, opacity: 1, offset: 0, fill: '#effff8' },
];

export default function BalancedEcosystemScene({ phoneSrc }: { phoneSrc: string }) {
  const id = `np-balanced-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const track = `${id}-track`, glow = `${id}-glow`, line = `${id}-line`;
  const orbitRef = useRef<SVGSVGElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      const svg = orbitRef.current;
      if (!svg) return;
      if (media.matches) svg.pauseAnimations(); else svg.unpauseAnimations();
    };
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  return (
    <div className={styles.scene}>
      <svg ref={orbitRef} className={styles.orbit} viewBox="0 0 720 570" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <filter id={glow} filterUnits="userSpaceOnUse" x="-24" y="-24" width="768" height="618">
            <feGaussianBlur stdDeviation="3.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <linearGradient id={line} x1="0" x2="1"><stop stopColor="#78ffdf" stopOpacity=".72"/><stop offset=".5" stopColor="#d2fff2"/><stop offset="1" stopColor="#38eac6" stopOpacity=".65"/></linearGradient>
          <path id={track} d={ORBIT_PATH}/>
        </defs>
        <use href={`#${track}`} fill="none" stroke="#21f3c8" strokeWidth="10" opacity=".12" filter={`url(#${glow})`}/>
        <use href={`#${track}`} fill="none" stroke={`url(#${line})`} strokeWidth="1.55" opacity=".76"/>
        <g filter={`url(#${glow})`} className={styles.particles}>
          {[0, 3.2, 6.4].flatMap((phase, group) => particles.map((p, index) => (
            <circle key={`${group}-${index}`} r={p.radius} fill={p.fill} opacity={p.opacity}>
              <animateMotion dur="9.6s" begin={`${-(phase + p.offset)}s`} repeatCount="indefinite" calcMode="paced"><mpath href={`#${track}`}/></animateMotion>
            </circle>
          )))}
        </g>
      </svg>
      <div className={styles.platform} aria-hidden="true"/>
      {/* Keep the approved local transparent phone mockup. Raw image preserves exact object-fit behavior. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.phone} src={phoneSrc} alt="Nirapod app home screen phone mockup" />
      {features.map((feature, index) => (
        <button type="button" key={feature.title} className={`${styles.node} ${styles[`n${index}`]}`} aria-pressed={selected === index} onClick={() => setSelected(selected === index ? null : index)}>
          <span className={styles.ico}><svg viewBox="0 0 24 24" aria-hidden="true">{feature.icon}</svg></span>
          <span><strong>{feature.title}</strong><small>{feature.text}</small></span>
        </button>
      ))}
    </div>
  );
}
