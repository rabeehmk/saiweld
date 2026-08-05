import { useEffect, useRef, useState } from 'react';
import './CinematicBanner.css';

const TOTAL_FRAMES = 51;
const FRAMES = Array.from(
  { length: TOTAL_FRAMES },
  (_, i) => `/gallery/images/ezgif-frame-${String(i + 1).padStart(3, '0')}.png`
);

export default function CinematicBanner() {
  const wrapRef = useRef(null);
  const [frameA, setFrameA] = useState(0);
  const [frameB, setFrameB] = useState(1);
  const [blend, setBlend] = useState(0);
  const [parallax, setParallax] = useState({ y: 0, scale: 1, opacity: 1 });
  const rafRef = useRef(null);
  const loadedRef = useRef(new Set());

  useEffect(() => {
    FRAMES.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => loadedRef.current.add(src);
    });
  }, []);

  useEffect(() => {
    const update = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;

      const rect = wrap.getBoundingClientRect();
      const scrollable = wrap.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
      const progress = scrollable > 0 ? scrolled / scrollable : 0;

      const eased = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      const exactFrame = eased * (TOTAL_FRAMES - 1);
      const indexA = Math.floor(exactFrame);
      const indexB = Math.min(indexA + 1, TOTAL_FRAMES - 1);
      const frameBlend = exactFrame - indexA;

      setFrameA(indexA);
      setFrameB(indexB);
      setBlend(frameBlend);

      const visibleRatio = Math.max(0, Math.min(1, (rect.bottom - 72) / (rect.height * 0.6)));
      setParallax({
        y: scrolled * 0.18,
        scale: 1 + progress * 0.08,
        opacity: 0.35 + visibleRatio * 0.65,
      });
    };

    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section className="cinematic-banner-wrap" ref={wrapRef} id="cinematic-banner" aria-label="Welding showcase">
      <div className="cinematic-banner-sticky">
        <div
          className="cinematic-banner-stage"
          style={{
            transform: `translate3d(0, ${parallax.y}px, 0) scale(${parallax.scale})`,
            opacity: parallax.opacity,
          }}
        >
          <img
            src={FRAMES[frameA]}
            alt=""
            className="cinematic-frame cinematic-frame-a"
            style={{ opacity: 1 - blend }}
            aria-hidden="true"
          />
          <img
            src={FRAMES[frameB]}
            alt=""
            className="cinematic-frame cinematic-frame-b"
            style={{ opacity: blend }}
            aria-hidden="true"
          />
        </div>

        <div className="cinematic-vignette" aria-hidden="true" />
        <div className="cinematic-gradient-top" aria-hidden="true" />
        <div className="cinematic-gradient-bottom" aria-hidden="true" />

        <div className="cinematic-caption">
          <span className="cinematic-tag">Industrial Excellence</span>
          <h2 className="cinematic-title">
            Precision Welding, <span>Powerful Results</span>
          </h2>
          <p className="cinematic-subtitle">Scroll to explore our world of welding &amp; industrial solutions</p>
        </div>

        <div className="cinematic-scroll-hint" aria-hidden="true">
          <span className="cinematic-scroll-line" />
          <span>Scroll</span>
        </div>
      </div>
    </section>
  );
}
