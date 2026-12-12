'use client';

import Image from '@/app/kyd/Img';
import { useEffect, useState } from 'react';
import type { Release } from '@/data/kyd/releases';
import { WatchLink } from './Theater';
import { StreamIcons } from './StreamLinks';
import { Icon } from './icons';

/* The new single follows the visitor down the page once the hero has
   scrolled away, so the music is always one tap off without filling the
   top of the page. Closing it lasts for the visit. */

const KEY = 'kyd-listen-bar-closed';

export default function ListenBar({ release }: { release: Release }) {
  const [past, setPast] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const dismissed = () => {
      try {
        return Boolean(sessionStorage.getItem(KEY));
      } catch {
        return false;
      }
    };
    const onScroll = () => setPast(!dismissed() && window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const on = past && !closed;

  // Lets the footer leave room for the bar.
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.kyd');
    if (!root) return;
    root.dataset.bar = String(on);
    return () => {
      delete root.dataset.bar;
    };
  }, [on]);

  const close = () => {
    setClosed(true);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {}
  };

  return (
    <aside className="kd-bar" data-on={on} aria-label="New single" inert={!on}>
      <div className="kd-wrap kd-bar-in">
        <div className="kd-bar-art">
          <Image src={release.art} alt="" fill sizes="44px" className="object-cover" />
        </div>
        <div className="min-w-0">
          <p className="kd-bar-sub">New single</p>
          <p className="kd-bar-title">{release.title}</p>
        </div>
        <StreamIcons release={release} />
        {release.video && (
          <WatchLink id={release.video} title={release.title} className="kd-bar-watch" label={`Watch the ${release.title} video`}>
            <b>Watch the video</b>
            <span className="kd-play">
              <Icon.play />
            </span>
          </WatchLink>
        )}
        <button type="button" className="kd-bar-x" onClick={close} aria-label="Hide the new single bar">
          <Icon.close />
        </button>
      </div>
    </aside>
  );
}
