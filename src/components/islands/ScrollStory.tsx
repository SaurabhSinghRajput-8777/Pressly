import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONFIG } from '../../data/site';
import { drawImageCover } from '../../utils/canvasCover';

gsap.registerPlugin(ScrollTrigger);

function getFrameUrl(index: number): string {
  const padded = String(index + 1).padStart(3, '0');
  return SITE_CONFIG.framePathTemplate.replace('{index}', padded);
}

export const ScrollStory: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const centerTextRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const stop1Ref = useRef<HTMLDivElement>(null);
  const stop2Ref = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);

    if (prefersReduced) {
      return;
    }

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const totalFrames = SITE_CONFIG.frameCount;
    const images: HTMLImageElement[] = new Array(totalFrames);
    const playhead = { frame: 0 };
    let lastRenderedFrame = -1;
    let isUnmounted = false;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      const currentImg = images[Math.round(playhead.frame)];
      if (currentImg && currentImg.complete && currentImg.naturalWidth > 0) {
        drawImageCover(ctx, currentImg, canvas.width, canvas.height);
      }
    };

    const renderFrame = (frameIndex: number, force = false) => {
      const clamped = Math.max(0, Math.min(totalFrames - 1, Math.round(frameIndex)));
      if (!force && clamped === lastRenderedFrame) return;
      const img = images[clamped];
      if (img && img.complete && img.naturalWidth > 0) {
        lastRenderedFrame = clamped;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        drawImageCover(ctx, img, canvas.width, canvas.height);
      }
    };

    const loadFrame = (index: number, onFirstReady?: () => void) => {
      if (images[index]) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameUrl(index);
      img.onload = () => {
        if (isUnmounted) return;
        if (index === 0 && onFirstReady) {
          onFirstReady();
        }
      };
      images[index] = img;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 1. Eagerly load first 15 frames so frame 0 renders immediately
    const initialBatch = Math.min(15, totalFrames);
    for (let i = 0; i < initialBatch; i++) {
      loadFrame(i, () => renderFrame(0));
    }

    // 2. Preload remaining frames in the background without blocking first paint
    const preloadRemaining = () => {
      for (let i = initialBatch; i < totalFrames; i++) {
        loadFrame(i);
      }
    };

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(preloadRemaining, { timeout: 1500 });
    } else {
      setTimeout(preloadRemaining, 300);
    }

    if (centerTextRef.current) {
      gsap.fromTo(
        centerTextRef.current,
        { opacity: 0, clipPath: 'inset(0 50% 0 50%)' },
        {
          opacity: 1,
          clipPath: 'inset(0 0% 0 0%)',
          duration: 1.0,
          ease: 'power3.out',
        }
      );
    }

    if (bottomBarRef.current) {
      gsap.fromTo(
        bottomBarRef.current,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }

    const stops = [0, 0.5355, 1];
    let currentStop = 0;
    let isAnimating = false;
    const animState = { progress: 0 };

    const applyProgress = (progress: number) => {
      const atStart = progress <= 0.02;
      (window as unknown as { __storyAtStart?: boolean }).__storyAtStart = atStart;
      const navbar = document.getElementById('site-navbar');
      if (navbar) {
        if (!atStart) {
          navbar.classList.add('-translate-y-full', 'opacity-0', 'pointer-events-none');
          navbar.classList.remove('translate-y-0', 'opacity-100');
        } else {
          navbar.classList.remove('-translate-y-full', 'opacity-0', 'pointer-events-none');
          navbar.classList.add('translate-y-0', 'opacity-100');
        }
      }

      const textOutEnd = 0.15;
      if (progress <= textOutEnd) {
        const t = progress / textOutEnd;
        if (centerTextRef.current) {
          centerTextRef.current.style.opacity = String(1 - t);
          centerTextRef.current.style.clipPath = `inset(0 ${t * 50}% 0 ${t * 50}%)`;
        }
        if (bottomBarRef.current) {
          bottomBarRef.current.style.opacity = String(1 - t);
          bottomBarRef.current.style.transform = `translateY(${t * 28}px)`;
        }
        if (overlayRef.current) {
          overlayRef.current.style.opacity = String(1 - t);
        }
        renderFrame(0);
      } else {
        if (centerTextRef.current) {
          centerTextRef.current.style.opacity = '0';
        }
        if (bottomBarRef.current) {
          bottomBarRef.current.style.opacity = '0';
        }
        if (overlayRef.current) {
          overlayRef.current.style.opacity = '0';
        }
        const frameProgress = (progress - textOutEnd) / (1 - textOutEnd);
        renderFrame(frameProgress * (totalFrames - 1));
      }

      if (stop1Ref.current) {
        const mid = 0.5355;
        const fadeInStart = 0.34;
        const fadeOutEnd = 0.72;
        let opacity = 0;
        let translateX = -40;
        let scale = 0.97;

        if (progress >= fadeInStart && progress <= mid) {
          const raw = (progress - fadeInStart) / (mid - fadeInStart);
          const t = raw * raw * (3 - 2 * raw);
          opacity = t;
          translateX = (1 - t) * -40;
          scale = 0.97 + t * 0.03;
        } else if (progress > mid && progress <= fadeOutEnd) {
          const raw = (progress - mid) / (fadeOutEnd - mid);
          const t = raw * raw * (3 - 2 * raw);
          opacity = 1 - t;
          translateX = -t * 40;
          scale = 1 - t * 0.03;
        }

        stop1Ref.current.style.opacity = String(opacity);
        stop1Ref.current.style.transform = `translate3d(${translateX}px, 0, 0) scale(${scale})`;
      }

      if (stop2Ref.current) {
        const fadeInStart = 0.684;
        const fadeInEnd = 0.82;
        let opacity = 0;
        let translateX = 48;
        let scale = 0.96;

        if (progress >= fadeInStart) {
          const t = Math.min(1, (progress - fadeInStart) / (fadeInEnd - fadeInStart));
          opacity = t;
          translateX = (1 - t) * 48;
          scale = 0.96 + t * 0.04;
        }

        stop2Ref.current.style.opacity = String(opacity);
        stop2Ref.current.style.transform = `translate3d(${translateX}px, 0, 0) scale(${scale})`;
      }
    };

    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const getLenis = () =>
      (
        window as unknown as {
          __lenis?: {
            stop: () => void;
            start: () => void;
            resize?: () => void;
            scrollTo?: (
              target: HTMLElement | string | number,
              opts?: { duration?: number; force?: boolean }
            ) => void;
          };
        }
      ).__lenis;
    getLenis()?.stop();

    const goToStop = (nextStop: number) => {
      if (nextStop < 0 || nextStop >= stops.length || nextStop === currentStop || isAnimating) {
        return;
      }
      const isFirstForward = currentStop === 0 && nextStop === 1;
      isAnimating = true;
      currentStop = nextStop;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      getLenis()?.stop();
      gsap.to(animState, {
        progress: stops[nextStop],
        duration: isFirstForward ? 2.6 : 2.2,
        ease: 'sine.inOut',
        onUpdate: () => applyProgress(animState.progress),
        onComplete: () => {
          isAnimating = false;
          if (currentStop === stops.length - 1) {
            document.documentElement.style.overflow = '';
            document.body.style.overflow = '';
            const l = getLenis();
            l?.start();
            l?.resize?.();
          }
        },
      });
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 8) return;
      if (window.scrollY > 5) return;
      if (e.deltaY > 0 && currentStop === stops.length - 1 && !isAnimating) return;
      if (e.deltaY < 0 && currentStop === 0 && !isAnimating) return;

      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.deltaY > 0) {
        goToStop(currentStop + 1);
      } else {
        goToStop(currentStop - 1);
      }
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (window.scrollY > 5) return;
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 30) return;
      if (deltaY > 0 && currentStop === stops.length - 1) return;
      if (deltaY < 0 && currentStop === 0) return;

      if (deltaY > 0) {
        goToStop(currentStop + 1);
      } else {
        goToStop(currentStop - 1);
      }
    };

    const unlockStory = (targetEl?: HTMLElement | null) => {
      gsap.killTweensOf(animState);

      const scrollToTarget = () => {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        const l = getLenis();
        if (targetEl) {
          if (l) {
            l.start();
            l.resize?.();
            l.scrollTo?.(targetEl, { duration: 1.2, force: true });
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } else {
          l?.start();
          l?.resize?.();
        }
      };

      if (currentStop === stops.length - 1 && !isAnimating) {
        scrollToTarget();
        return;
      }

      isAnimating = true;
      currentStop = stops.length - 1;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      getLenis()?.stop();

      gsap.to(animState, {
        progress: 1,
        duration: 2.2,
        ease: 'sine.inOut',
        onUpdate: () => applyProgress(animState.progress),
        onComplete: () => {
          isAnimating = false;
          scrollToTarget();
        },
      });
    };

    const resetStory = () => {
      gsap.killTweensOf(animState);
      isAnimating = true;
      currentStop = 0;
      getLenis()?.stop();
      window.scrollTo(0, 0);
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      gsap.to(animState, {
        progress: 0,
        duration: 2.6,
        ease: 'sine.inOut',
        onUpdate: () => applyProgress(animState.progress),
        onComplete: () => {
          isAnimating = false;
        },
      });
    };

    (window as unknown as { __presslyUnlock?: () => void; __presslyReset?: () => void }).__presslyUnlock = unlockStory;
    (window as unknown as { __presslyReset?: () => void }).__presslyReset = resetStory;

    window.addEventListener('wheel', onWheel, { capture: true, passive: false });
    section.addEventListener('touchstart', onTouchStart, { passive: true });
    section.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      isUnmounted = true;
      delete (window as unknown as { __presslyUnlock?: () => void }).__presslyUnlock;
      delete (window as unknown as { __presslyReset?: () => void }).__presslyReset;
      getLenis()?.start();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('wheel', onWheel, { capture: true });
      section.removeEventListener('touchstart', onTouchStart);
      section.removeEventListener('touchend', onTouchEnd);
      gsap.killTweensOf(animState);
    };
  }, []);

  if (reducedMotion) {
    return (
      <section id="process" className="relative h-screen w-full overflow-hidden bg-bg-dark">
        <img
          src="/images/hero-mustard.webp"
          alt="Sunlit mustard harvest field"
          width={1280}
          height={720}
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover"
        />
      </section>
    );
  }

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-bg-dark"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full block"
        style={{ filter: 'contrast(1.08) brightness(1.02) saturate(1.05)' }}
        aria-label="Cold-pressed oil extraction visual story"
      />
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black/25 backdrop-blur-[2px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(0, 0, 0, 0.45) 0%, transparent 25%)' }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full w-full px-6 sm:px-12 flex flex-col justify-center items-center text-center pointer-events-none">
        <div ref={centerTextRef}>
          <h1
            className="text-[44px] sm:text-[64px] lg:text-[84px] font-bold leading-[1.06] tracking-[-0.02em] text-[#fff]"
            style={{ fontFamily: 'Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif' }}
          >
            Every drop begins in the{' '}
            <span
              className="text-[52px] sm:text-[74px] lg:text-[98px] font-normal italic leading-[1.06] tracking-[-0.01em] text-brand-amber"
              style={{
                fontFamily:
                  'amandine, serifItalic, "serifItalic Fallback", Georgia, "Times New Roman", serif',
              }}
            >
              soil.
            </span>
          </h1>
          <p
            className="mt-5 text-[20px] sm:text-[24px] font-medium leading-[34px] text-[#fff] max-w-[620px] mx-auto"
            style={{ fontFamily: 'Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif' }}
          >
            Follow the journey of our single-origin harvest,
            <br />
            grown without rush, pressed without heat.
          </p>
        </div>

        <div
          ref={stop1Ref}
          className="absolute left-6 sm:left-12 top-1/3 -translate-y-1/2 max-w-md text-left opacity-0 pointer-events-none"
          style={{ textShadow: '0 2px 16px rgba(0,0,0,0.45)', willChange: 'transform, opacity' }}
        >
          <p
            className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#f4f3eb]"
            style={{ fontFamily: 'Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif' }}
          >
            Cold Extraction · Below 45°C
          </p>
          <h2
            className="mt-3 text-[42px] sm:text-[56px] font-bold leading-[1.08] tracking-[-0.02em] text-[#fff]"
            style={{ fontFamily: 'Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif' }}
          >
            Pressed slow.
            <br />
            Poured{' '}
            <span
              className="text-[48px] sm:text-[64px] font-normal italic text-brand-amber"
              style={{
                fontFamily:
                  'amandine, serifItalic, "serifItalic Fallback", Georgia, "Times New Roman", serif',
              }}
            >
              pure
            </span>
            .
          </h2>
          <p
            className="mt-4 text-base sm:text-[17px] leading-[1.6] text-[#f4f3eb]"
            style={{ fontFamily: 'Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif' }}
          >
            Slow low-temperature pressing keeps natural antioxidants, vitamins, and authentic aroma intact—never bleached, never deodorized.
          </p>
        </div>

        <div
          ref={stop2Ref}
          className="absolute right-6 sm:right-12 top-1/3 -translate-y-1/2 max-w-md text-right opacity-0 pointer-events-none"
          style={{ textShadow: '0 2px 16px rgba(0,0,0,0.45)', willChange: 'transform, opacity' }}
        >
          <p
            className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#f4f3eb]"
            style={{ fontFamily: 'Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif' }}
          >
            Unfiltered · Lab-Tested
          </p>
          <h2
            className="mt-3 text-[42px] sm:text-[56px] font-bold leading-[1.08] tracking-[-0.02em] text-[#fff]"
            style={{ fontFamily: 'Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif' }}
          >
            Sealed in glass.
            <br />
            Delivered{' '}
            <span
              className="text-[48px] sm:text-[64px] font-normal italic text-brand-amber"
              style={{
                fontFamily:
                  'amandine, serifItalic, "serifItalic Fallback", Georgia, "Times New Roman", serif',
              }}
            >
              fresh
            </span>
            .
          </h2>
          <p
            className="mt-4 text-base sm:text-[17px] leading-[1.6] text-[#f4f3eb]"
            style={{ fontFamily: 'Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif' }}
          >
            Zero preservatives, zero argemone adulteration—bottled in small batches straight from our mill to your kitchen.
          </p>
        </div>

        <div
          ref={bottomBarRef}
          className="absolute bottom-6 left-6 sm:left-12 right-6 sm:right-12 flex items-center justify-between text-sm sm:text-[15px] font-semibold text-[#fff]"
          style={{ fontFamily: 'Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif' }}
        >
          <span>Est. 2024 • Single-Origin</span>
          <span className="inline-flex items-center gap-2">
            <span>Scroll to begin the story</span>
            <span className="inline-block animate-[bounce_2.5s_infinite]" aria-hidden="true">
              ↓
            </span>
          </span>
        </div>
      </div>
    </section>
  );
};

export default ScrollStory;
