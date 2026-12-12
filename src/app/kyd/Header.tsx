'use client';

import Image from '@/app/kyd/Img';
import { useEffect, useState } from 'react';
import { site, nav } from '@/data/kyd/site';
import K from './K';
import MobileNav from './MobileNav';
import CartButton from './cart/CartButton';

/* One header for every page. Over a hero photo (`overlay`) it starts clear
   and turns solid once the page scrolls; elsewhere it is solid from the top. */

export default function Header({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [overlay]);

  return (
    <header className="kd-header" data-solid={!overlay || scrolled}>
      <div className="kd-wrap kd-header-in">
        <K href="/" aria-label="Kentucky Dom, home" className="flex shrink-0 items-center gap-3">
          <Image src={site.brand.wordmark} alt="Kentucky Dom" width={280} height={54} priority className="h-6 w-auto md:h-7" />
        </K>
        <nav className="kd-nav" aria-label="Main">
          {nav.map((n) => (
            <K key={n.label} href={n.href}>
              {n.label}
            </K>
          ))}
        </nav>
        <div className="flex items-center gap-1 md:gap-3">
          <a href={site.streaming[0].url} target="_blank" rel="noreferrer" className="kyd-btn kyd-btn-ghost kyd-btn-sm hidden sm:inline-flex">
            Listen
          </a>
          {site.features.store && <CartButton />}
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
