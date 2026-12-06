import React, { useEffect, useRef, useState } from 'react';
import TechText from './TechText.jsx';
import { SITE_CONFIG } from '../../data/site';

export const Preloader: React.FC = () => {
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);
  const [dockTransform, setDockTransform] = useState('translate3d(0, 0, 0) scale(1)');
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const minDelayMs = 1900;
    const maxDelayMs = 15000;
    const start = performance.now();
    let fadeTimer: number | undefined;
    let removeTimer: number | undefined;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      const elapsed = performance.now() - start;
      const wait = Math.max(0, minDelayMs - elapsed);
      fadeTimer = window.setTimeout(() => {
        const navLogo = document.querySelector('#site-navbar a[aria-label]') as HTMLElement | null;
        if (navLogo && logoRef.current) {
          const navRect = navLogo.getBoundingClientRect();
          const preRect = logoRef.current.getBoundingClientRect();
          const dx = navRect.left + navRect.width / 2 - (preRect.left + preRect.width / 2);
          const dy = navRect.top + navRect.height / 2 - (preRect.top + preRect.height / 2);
          const scale = navRect.width / preRect.width;
          setDockTransform(`translate3d(${dx}px, ${dy}px, 0) scale(${scale})`);
        }
        setFading(true);
        removeTimer = window.setTimeout(() => {
          if (navLogo) {
            navLogo.style.opacity = '1';
          }
          setDone(true);
        }, 780);
      }, wait);
    };

    const framesReady = Boolean(
      (window as unknown as { __presslyFramesReady?: boolean }).__presslyFramesReady
    );

    if (framesReady) {
      finish();
    } else {
      window.addEventListener('pressly:frames-ready', finish, { once: true });
      const fallback = window.setTimeout(finish, maxDelayMs);
      return () => {
        window.removeEventListener('pressly:frames-ready', finish);
        window.clearTimeout(fallback);
        if (fadeTimer) window.clearTimeout(fadeTimer);
        if (removeTimer) window.clearTimeout(removeTimer);
      };
    }

    return () => {
      if (fadeTimer) window.clearTimeout(fadeTimer);
      if (removeTimer) window.clearTimeout(removeTimer);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center ${
        fading ? 'pointer-events-none' : ''
      }`}
      aria-hidden={fading}
    >
      <div
        className={`absolute inset-0 bg-bg-dark ${fading ? 'opacity-0' : 'opacity-100'}`}
        style={{
          transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
      <div
        ref={logoRef}
        className={`relative z-10 w-60 sm:w-80 lg:w-96 h-20 sm:h-24 lg:h-28 ${fading ? 'opacity-0' : 'opacity-100'}`}
        style={{
          transform: dockTransform,
          transition:
            'transform 750ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease-out 450ms',
          willChange: 'transform, opacity',
        }}
      >
        <TechText
          text={SITE_CONFIG.brandName}
          fontFamily='Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif'
          fontWeight={700}
          fontSize={84}
          letterSpacing={0.04}
          color="#FFD900"
          accentColor="#FFD900"
          reveal="letter"
          dashLength={4}
          dashGap={2}
          specks={15}
          speed={0.45}
          intro="type"
          introDuration={1.4}
          clickKick={false}
          draggable={false}
          guides={false}
          labels={false}
        />
      </div>
      <p
        className={`relative z-10 mt-4 text-[11px] font-medium uppercase tracking-[0.24em] text-[#f4f3eb]/60 ${
          fading ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          fontFamily: 'Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif',
          transition: 'opacity 250ms ease-out',
        }}
      >
        Pure · Unrefined · Cold-Pressed
      </p>
    </div>
  );
};

export default Preloader;
