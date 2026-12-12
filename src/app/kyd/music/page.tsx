import type { Metadata } from 'next';
import Image from '@/app/kyd/Img';
import Header from '../Header';
import SiteFooter from '../SiteFooter';
import StreamLinks from '../StreamLinks';
import ReleaseCard from '../ReleaseCard';
import VideoTheater from '../VideoTheater';
import { WatchLink } from '../Theater';
import { Icon } from '../icons';
import { releases, featuredRelease, formatReleaseDate } from '@/data/kyd/releases';
import { videos } from '@/data/kyd/videos';
import { site } from '@/data/kyd/site';

export const metadata: Metadata = {
  title: 'Music',
  description: 'Every Kentucky Dom release, newest first, with links to Spotify, Apple Music, YouTube and Deezer. Plus the official videos.',
  alternates: { canonical: '/music' },
};

export default function MusicPage() {
  const f = featuredRelease;
  const rest = releases.filter((r) => r !== f);
  const own = rest.filter((r) => r.type !== 'feature');
  const feats = rest.filter((r) => r.type === 'feature');
  const youtube = site.socials.find((s) => s.id === 'youtube')!;

  return (
    <>
      <Header />
      <main className="kd-below-header">
        {/* Featured single */}
        <section className="relative isolate overflow-hidden" style={{ background: 'var(--kyd-ink)' }}>
          <div className="absolute inset-0 -z-10 opacity-35">
            <Image src={f.art} alt="" fill sizes="100vw" className="scale-125 object-cover blur-3xl" aria-hidden />
          </div>
          <div className="kd-wrap grid items-center gap-8 py-10 md:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] md:gap-14 md:py-24">
            <div className="kd-rise relative mx-auto aspect-square w-full max-w-[26rem]" style={{ boxShadow: '0 0 0 1px var(--kyd-hair), 0 40px 70px rgba(0,0,0,.6)' }}>
              <Image src={f.art} alt={`${f.title} cover art`} fill priority sizes="(min-width: 768px) 416px, 100vw" className="object-cover" />
            </div>
            <div className="kd-rise kd-rise-2">
              <p className="kd-meta">New single, {formatReleaseDate(f.date)}</p>
              <h1 className="kd-h1 mt-3">{f.title}</h1>
              <blockquote className="kd-quote mt-6 max-w-xl text-[clamp(1.2rem,2vw,1.5rem)] text-white/85">
                {site.featuredLyric.lines.map((l, i) => (
                  <span key={i} className="block">
                    {l}
                  </span>
                ))}
              </blockquote>
              <p className="mt-5 max-w-xl text-white/60">{f.note}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {f.video && (
                  <WatchLink id={f.video} title={f.title} className="kyd-btn kyd-btn-gold">
                    <Icon.play className="h-5 w-5" /> Watch the video
                  </WatchLink>
                )}
              </div>
              <div className="mt-3">
                <StreamLinks release={{ ...f, links: { ...f.links, youtube: undefined } }} quiet />
              </div>
            </div>
          </div>
        </section>

        {/* Spotify player */}
        <section className="kd-section">
          <div className="kd-wrap grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-start lg:gap-14">
            <div>
              <h2 className="kd-h2">Top tracks</h2>
              <p className="kd-lede mt-4">Follow on Spotify or Apple Music and every release lands in your library the day it comes out.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {site.streaming.map((s) => (
                  <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="kyd-btn kyd-btn-ghost kyd-btn-sm">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-xl bg-black/30">
              <iframe
                title="Kentucky Dom on Spotify"
                src={`https://open.spotify.com/embed/artist/${site.ids.spotifyArtist}?utm_source=generator&theme=0`}
                width="100%"
                height="420"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* Discography */}
        <section className="kd-wrap pb-16 md:pb-24">
          <div className="kd-head border-b border-[color:var(--kyd-hair)] pb-5">
            <h2 className="kd-h2">Discography</h2>
            <p className="kd-meta">{own.length + 1} releases, 2020 to today</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            <ReleaseCard r={f} />
            {own.map((r) => (
              <ReleaseCard key={r.slug} r={r} />
            ))}
          </div>

          <div className="kd-head mt-20 border-b border-[color:var(--kyd-hair)] pb-5">
            <h2 className="kd-h3">Guest spots</h2>
            <p className="kd-meta">On other artists&apos; records</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {feats.map((r) => (
              <ReleaseCard key={r.slug} r={r} />
            ))}
          </div>
        </section>

        {/* Videos */}
        <section id="videos" className="kd-section scroll-mt-16 border-t border-[color:var(--kyd-line)]" style={{ background: 'var(--kyd-ink)' }}>
          <div className="kd-wrap kd-head">
            <h2 className="kd-h2">Official videos</h2>
            <a href={youtube.url} target="_blank" rel="noreferrer" className="kyd-btn kyd-btn-ghost kyd-btn-sm">
              <Icon.youtube className="h-4 w-4" /> YouTube channel
            </a>
          </div>
          <div className="mt-6 md:mx-auto md:mt-8 md:max-w-[82rem] md:px-8">
            <VideoTheater videos={videos} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
