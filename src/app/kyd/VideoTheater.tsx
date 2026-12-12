'use client';

import { useRef, useState } from 'react';
import { thumb, type Video } from '@/data/kyd/videos';
import { embedUrl } from './Theater';
import { Icon } from './icons';

/* Videos play on the page: a stage, and a list of the others beside it.
   Picking one puts it on the stage and playing; the one it replaced goes
   back in the list. The YouTube player only loads once something is played. */

const caption = (v: Video) => [v.date.slice(0, 4), v.views ? `${v.views} views` : ''].filter(Boolean).join(', ');

/* YouTube answers a missing max-res thumbnail with a tiny grey placeholder
   rather than an error, so check the size and fall back. */
const fallback = (id: string) => (e: React.SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget;
  if (img.naturalWidth <= 120 && !img.src.includes('hqdefault')) img.src = thumb(id, 'hq');
};

export default function VideoTheater({ videos }: { videos: Video[] }) {
  const [current, setCurrent] = useState(videos[0]);
  const [playing, setPlaying] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  const pick = (v: Video) => {
    setCurrent(v);
    setPlaying(true);
    const r = stage.current?.getBoundingClientRect();
    if (r && (r.top < 64 || r.bottom > window.innerHeight)) {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: window.scrollY + r.top - 80, behavior: smooth ? 'smooth' : 'auto' });
    }
  };

  return (
    <div className="kd-theater">
      <div ref={stage} className="kd-stage">
        {playing ? (
          <iframe
            key={current.id}
            src={embedUrl(current.id)}
            title={current.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="kd-stage-poster" onClick={() => setPlaying(true)} aria-label={`Play ${current.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={current.id} src={thumb(current.id, 'max')} alt="" loading="lazy" onLoad={fallback(current.id)} />
            <span className="kd-play kd-play-lg">
              <Icon.play />
            </span>
            <span className="kd-stage-cap">
              <strong>{current.title}</strong>
              <span>{caption(current)}</span>
            </span>
          </button>
        )}
      </div>
      <div className="kd-queue-col">
        <ol className="kd-queue" aria-label="More videos">
          {videos
            .filter((v) => v.id !== current.id)
            .map((v) => (
            <li key={v.id}>
              <button type="button" onClick={() => pick(v)}>
                <span className="kd-queue-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb(v.id, 'hq')} alt="" loading="lazy" />
                </span>
                <span className="kd-queue-text">
                  <b>{v.title}</b>
                  <small>{caption(v)}</small>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
