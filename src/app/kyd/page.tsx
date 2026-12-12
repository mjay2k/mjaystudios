import type { Metadata } from 'next';
import { getImageProps } from 'next/image';
import Image, { PHOTO_QUALITY } from '@/app/kyd/Img';
import Header from './Header';
import SiteFooter from './SiteFooter';
import StreamLinks, { StreamIcons } from './StreamLinks';
import Follow from './Follow';
import VideoTheater from './VideoTheater';
import LyricReveal from './LyricReveal';
import ListenBar from './ListenBar';
import Rail from './Rail';
import K from './K';
import { WatchLink } from './Theater';
import { Icon } from './icons';
import { site } from '@/data/kyd/site';
import { ownReleases, featuredRelease, formatReleaseDate } from '@/data/kyd/releases';
import { videos } from '@/data/kyd/videos';

/* Home. Who Dom is comes first: the name and his line in the hero, then what
   he stands for. The new single rides along in a bar instead of filling the
   top of the page, and gets its moment in the lyric and the video stage. */

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const PILLAR_PHOTOS: Record<string, { src: string; alt: string; position: string }> = {
  God: { src: '/kyd/press/kentucky-dom-19.jpg', alt: 'Kentucky Dom leaning on a fence post at golden hour', position: '40% 30%' },
  Country: { src: '/kyd/press/kentucky-dom-98.jpg', alt: 'Kentucky Dom leaning on a barn post beside an American flag', position: '20% 30%' },
  Family: { src: '/kyd/press/born-and-raised-2-198.jpg', alt: 'Kentucky Dom dancing in front of friends and family outside a barn', position: '50% 30%' },
};

const STREAM_ICON: Record<string, keyof typeof Icon> = {
  spotify: 'spotify',
  apple: 'apple',
  youtube: 'youtube',
  deezer: 'deezer',
  amazon: 'amazon',
};

function HeroPhoto() {
  // Art direction: the tall truck-door portrait on phones, the wide hat-tip
  // on everything larger. One <img>, so only the matching file downloads.
  const alt = 'Kentucky Dom in a black hat and burgundy tux jacket beside his truck';
  const wide = getImageProps({ alt, src: '/kyd/press/bluegrass-uk-8.jpg', width: 3200, height: 2129, sizes: '100vw', quality: PHOTO_QUALITY });
  const tall = getImageProps({ alt, src: '/kyd/press/bluegrass-uk-11.jpg', width: 2129, height: 3200, sizes: '100vw', quality: PHOTO_QUALITY });
  const { srcSet: _unused, ...img } = tall.props;
  void _unused;
  return (
    <picture className="kd-hero-photo">
      <source media="(min-width: 768px)" srcSet={wide.props.srcSet} sizes="100vw" />
      <source media="(max-width: 767px)" srcSet={tall.props.srcSet} sizes="100vw" />
      {/* alt comes in with the spread props */}
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...img} loading="eager" fetchPriority="high" />
    </picture>
  );
}

export default function HomePage() {
  const f = featuredRelease;
  const quote = site.quotes[1];
  const youtube = site.socials.find((s) => s.id === 'youtube')!;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    image: `${site.url}/kyd/brand/share.jpg`,
    description: site.bio.short,
    genre: 'Country',
    foundingLocation: { '@type': 'Place', name: site.hometown },
    sameAs: [...site.socials.map((s) => s.url), ...site.streaming.filter((s) => s.id !== 'amazon').map((s) => s.url)],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Header overlay />
      <main>
        {/* Hero: the name, his line, and the new single docked underneath */}
        <section className="kd-hero">
          <HeroPhoto />
          <div className="kd-hero-in">
            <p className="kd-from kd-meta kd-rise">
              {site.hometown} <i aria-hidden /> {site.contact.label}
            </p>
            <div className="kd-lockup kd-rise kd-rise-2">
              <h1 className="kd-name">
                <span>Kentucky</span> <span>Dom</span>
              </h1>
              <p className="kd-tag md:hidden">{site.tagline}</p>
            </div>
            <div className="kd-hero-row">
              <p className="kd-tag kd-rise kd-rise-3 hidden md:block">{site.tagline}</p>
              <div className="kd-single kd-rise kd-rise-3">
                <div className="kd-single-art">
                  <Image src={f.art} alt={`${f.title} cover art`} fill sizes="68px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="kd-meta">New single, out now</p>
                  <p className="kd-single-title">{f.title}</p>
                </div>
                {f.video && (
                  <WatchLink id={f.video} title={f.title} className="kd-single-watch" label={`Watch the ${f.title} video`}>
                    <b>Watch the video</b>
                    <span className="kd-play">
                      <Icon.play />
                    </span>
                  </WatchLink>
                )}
                <div className="kd-single-links">
                  <span className="kd-meta !text-white/50">Stream it</span>
                  <StreamIcons release={f} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What he stands for */}
        <section className="kd-section">
          <div className="kd-wrap kd-creed-head">
            <h2 className="kd-h2">{site.message.headline}</h2>
            <p className="kd-lede">{site.message.sub}</p>
          </div>
          <div className="kd-pillars md:mx-auto md:max-w-[82rem] md:px-8">
            {site.message.pillars.map((p) => {
              const photo = PILLAR_PHOTOS[p.title];
              return (
                <article key={p.title} className="kd-pillar">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    style={{ objectPosition: photo.position }}
                  />
                  <div className="kd-pillar-body">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* The lines he says on camera every day */}
        <div className="kd-marquee">
          <div className="kd-marquee-track">
            <ul aria-label="Things Dom says">
              {site.catchphrases.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <ul aria-hidden>
              {site.catchphrases.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* The single, in its own words */}
        <section className="kd-lyric">
          <div className="kd-lyric-photo">
            <Image
              src="/kyd/press/dom-st-louis-52.jpg"
              alt="Black and white portrait of Kentucky Dom in a studio hallway lined with framed records"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
          </div>
          <div className="kd-lyric-body">
            <LyricReveal lines={site.featuredLyric.lines} />
            <div className="kd-lyric-credit">
              <h2 className="kd-h3">{f.title}</h2>
              <p className="mt-3 text-white/65">
                {f.note} Released {formatReleaseDate(f.date)} on {site.contact.label}.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2">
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

        {/* Videos, playing on the page */}
        <section id="watch" className="kd-section scroll-mt-16 !pt-[clamp(2rem,5vw,4rem)]">
          <div className="kd-wrap kd-head">
            <h2 className="kd-h2">Watch</h2>
            <a href={youtube.url} target="_blank" rel="noreferrer" className="kyd-btn kyd-btn-ghost kyd-btn-sm">
              <Icon.youtube className="h-4 w-4" /> YouTube channel
            </a>
          </div>
          <div className="mt-6 md:mx-auto md:mt-8 md:max-w-[82rem] md:px-8">
            <VideoTheater videos={videos} />
          </div>
        </section>

        {/* The man */}
        <section className="kd-section border-t border-[color:var(--kyd-line)]" style={{ background: 'var(--kyd-ink)' }}>
          <div className="kd-about md:mx-auto md:max-w-[82rem] md:px-8">
            <div className="kd-about-photo">
              <Image
                src="/kyd/press/dom-goebel-29-mj.jpg"
                alt="Kentucky Dom in a sherpa-lined denim jacket and black hat, leaning on hay bales in a barn"
                fill
                sizes="(min-width: 1024px) 34rem, 100vw"
              />
            </div>
            <div className="px-4 md:px-0">
              <blockquote>
                <p className="kd-quote text-[clamp(1.6rem,3.1vw,2.5rem)]">&ldquo;{quote.text}&rdquo;</p>
                <cite className="kd-meta mt-4 block not-italic">{quote.source}</cite>
              </blockquote>
              <p className="mt-8 max-w-[38rem] text-[17px] leading-[1.7] text-white/70">{site.bio.short}</p>
              <dl className="kd-facts mt-8 max-w-[38rem]">
                {site.facts.map((x) => (
                  <div key={x.label}>
                    <dt>{x.label}</dt>
                    <dd>{x.value}</dd>
                  </div>
                ))}
              </dl>
              <K href="/about" className="kyd-btn kyd-btn-ghost mt-9">
                Read his story
              </K>
            </div>
          </div>
        </section>

        {/* The records */}
        <section className="kd-section">
          <Rail
            label="releases"
            head={
              <>
                <h2 className="kd-h2">The records</h2>
                <p className="kd-meta">{ownReleases.length} releases since 2020</p>
              </>
            }
          >
            {ownReleases.map((r, i) => {
              const primary = r.links.spotify ?? r.links.apple ?? r.links.youtube ?? r.links.deezer;
              return (
                <article key={r.slug} className="kd-sleeve" role="listitem">
                  <a href={primary} target="_blank" rel="noreferrer" className="kd-sleeve-art" aria-label={`Listen to ${r.title}`}>
                    <Image src={r.art} alt={`${r.title} cover art`} fill sizes="(min-width: 768px) 240px, 184px" />
                    {i === 0 && <span className="kd-sleeve-new">New</span>}
                  </a>
                  <h3>{r.title}</h3>
                  <div className="kd-sleeve-meta">
                    <span>{[r.year, r.type === 'ep' ? 'EP' : '', r.featuring ? `feat. ${r.featuring}` : ''].filter(Boolean).join(', ')}</span>
                    <StreamIcons release={r} small />
                  </div>
                </article>
              );
            })}
          </Rail>
          <div className="kd-wrap mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-center md:justify-between">
            <div className="kd-platforms">
              {site.streaming.map((s) => {
                const I = Icon[STREAM_ICON[s.id]];
                return (
                  <a key={s.id} href={s.url} target="_blank" rel="noreferrer">
                    <I /> {s.label}
                  </a>
                );
              })}
            </div>
            <K href="/music" className="kyd-btn kyd-btn-ghost self-start">
              All music
            </K>
          </div>
        </section>

        {/* Follow */}
        <section className="kd-section border-t border-[color:var(--kyd-line)]">
          <Follow />
        </section>

        {/* Booking */}
        <section className="kd-book">
          <Image
            src="/kyd/press/born-and-raised-2-204.jpg"
            alt="Kentucky Dom with his arms out, a crowd behind him outside a barn"
            fill
            sizes="100vw"
          />
          <div className="kd-wrap kd-book-in">
            <h2 className="kd-h2 max-w-[11ch]">Bring Dom to your stage</h2>
            <p className="kd-lede mt-5 !max-w-md">Festivals, fairs, rodeos, churches, private events. Full band or acoustic.</p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <K href="/book" className="kyd-btn kyd-btn-gold">
                Book a show
              </K>
              <a href={`mailto:${site.contact.booking}`} className="kyd-condensed text-xl font-semibold tracking-wide text-white/85 hover:text-[color:var(--kyd-gold-bright)]">
                {site.contact.booking}
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ListenBar release={f} />
    </>
  );
}
