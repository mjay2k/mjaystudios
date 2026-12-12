'use client';

import { useEffect, useRef } from 'react';

/* The lyric lights up word by word as it scrolls through the screen. This
   only writes one CSS variable (--p, 0 to 1); the per-word math lives in
   kyd.css. With no JavaScript, or with reduced motion, every word is lit. */

export default function LyricReveal({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = lines.map((l) => l.split(' '));
  const total = words.reduce((n, w) => n + w.length, 0);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts when the block's top reaches 82% of the screen height, ends
      // when its bottom reaches 62%.
      const p = (vh * 0.82 - r.top) / (vh * 0.2 + r.height);
      el.style.setProperty('--p', String(Math.min(1, Math.max(0, p))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  let i = 0;
  return (
    <p ref={ref} className="kd-lines" style={{ ['--n' as string]: total }}>
      {words.map((line, l) => (
        <span key={l}>
          {line.map((w, k) => (
            <i key={k} style={{ ['--i' as string]: i++ }}>
              {w}
              {k < line.length - 1 ? ' ' : ''}
            </i>
          ))}
        </span>
      ))}
    </p>
  );
}
