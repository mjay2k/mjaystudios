import Image from '@/app/kyd/Img';
import type { Release } from '@/data/kyd/releases';
import { StreamIcons } from './StreamLinks';

/* Cover art, title, credit line, and an icon for each service it is on. */
export default function ReleaseCard({ r }: { r: Release }) {
  const primary = r.links.spotify ?? r.links.apple ?? r.links.youtube ?? r.links.deezer;
  const credit = [r.artist, r.featuring ? `feat. ${r.featuring}` : '', r.type === 'ep' ? 'EP' : '', String(r.year)].filter(Boolean).join(', ');
  return (
    <article className="kd-sleeve !w-auto">
      <a href={primary} target="_blank" rel="noreferrer" className="kd-sleeve-art" aria-label={`Listen to ${r.title}`}>
        <Image src={r.art} alt={`${r.title} cover art`} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" />
      </a>
      <h3>{r.title}</h3>
      <p className="mt-1 text-sm text-white/50">{credit}</p>
      <div className="-ml-1.5 mt-1">
        <StreamIcons release={r} small />
      </div>
    </article>
  );
}
