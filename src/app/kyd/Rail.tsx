'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from './icons';

/* Horizontal shelf. Swipe or trackpad-scroll it; with a mouse, the two
   buttons page through. Buttons disable at either end. */

export default function Rail({ children, label, head }: { children: React.ReactNode; label: string; head?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const page = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: smooth ? 'smooth' : 'auto' });
  };

  return (
    <div>
      <div className="kd-wrap kd-head">
        <div>{head}</div>
        <div className="kd-rail-btns">
          <button type="button" onClick={() => page(-1)} disabled={edge.start} aria-label={`Scroll ${label} back`}>
            <Icon.chevron className="rotate-180" />
          </button>
          <button type="button" onClick={() => page(1)} disabled={edge.end} aria-label={`Scroll ${label} forward`}>
            <Icon.chevron />
          </button>
        </div>
      </div>
      <div ref={ref} className="kd-rail mt-6" role="list" aria-label={label} onScroll={measure}>
        {children}
      </div>
    </div>
  );
}
