'use client';

import { useEffect, useState } from 'react';
import { site, nav } from '@/data/kyd/site';
import { Icon } from './icons';
import K from './K';

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="-mr-2 p-2">
        <Icon.menu className="h-6 w-6" />
      </button>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[90] flex h-[100dvh] flex-col"
          style={{ background: 'var(--kyd-black)', color: 'var(--kyd-cream)' }}
        >
          <div className="flex h-16 items-center justify-between px-4">
            <span className="kd-meta">Kentucky Dom</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="-mr-2 p-2" autoFocus>
              <Icon.close className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center px-4" aria-label="Main">
            {[{ label: 'Home', href: '/' }, ...nav].map((n, i) => (
              <K
                key={n.label}
                href={n.href}
                onClick={() => setOpen(false)}
                className="kyd-display kd-rise border-b border-white/10 py-3.5 text-5xl uppercase"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                {n.label}
              </K>
            ))}
            <a
              href={site.streaming[0].url}
              target="_blank"
              rel="noreferrer"
              className="kyd-btn kyd-btn-gold kd-rise mt-8 w-full"
              style={{ animationDelay: '0.36s' }}
            >
              <Icon.spotify className="h-5 w-5" /> Listen on Spotify
            </a>
          </nav>
          <div className="flex items-center justify-center gap-6 px-6 pb-10 pt-6 text-white/60">
            {site.socials.map((s) => {
              const I = Icon[s.id as keyof typeof Icon];
              return (
                <a key={s.id} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="p-1 hover:text-white">
                  <I className="h-6 w-6" />
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
