import type { Metadata } from 'next';
import Image from '@/app/kyd/Img';
import Header from '../Header';
import SiteFooter from '../SiteFooter';
import Follow from '../Follow';
import Gallery from '../Gallery';
import K from '../K';
import { Icon } from '../icons';
import { site } from '@/data/kyd/site';
import { photos } from '@/data/kyd/gallery';
import { press } from '@/data/kyd/press';

export const metadata: Metadata = {
  title: 'About',
  description: site.bio.short,
  alternates: { canonical: '/about' },
};

// Photos used large elsewhere on this page stay out of the gallery.
const HERO = '/kyd/press/kentucky-dom-96.jpg';

export default function AboutPage() {
  const gallery = photos.filter((p) => p.src !== HERO);
  return (
    <>
      <Header />
      <main className="kd-below-header">
        <section className="grid md:mx-auto md:max-w-[82rem] md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:items-center md:gap-14 md:px-8 md:py-20">
          <div className="relative aspect-[4/3] overflow-hidden md:order-2 md:aspect-[4/5]">
            <Image
              src={HERO}
              alt="Close portrait of Kentucky Dom in a grey hat and mirrored sunglasses"
              fill
              priority
              sizes="(min-width: 768px) 40rem, 100vw"
              className="object-cover object-[30%_30%]"
            />
          </div>
          <div className="px-4 py-10 md:px-0 md:py-0">
            <p className="kd-meta kd-rise">{site.realName}, {site.hometown}</p>
            <h1 className="kd-h1 kd-rise kd-rise-2 mt-4 !text-[clamp(2.6rem,5.6vw,5rem)]">{site.tagline}</h1>
            <p className="kd-lede kd-rise kd-rise-3 mt-6 !max-w-xl">{site.bio.short}</p>
          </div>
        </section>

        <section className="kd-section border-t border-[color:var(--kyd-line)]" style={{ background: 'var(--kyd-ink)' }}>
          <div className="kd-wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <div>
              <h2 className="kd-h2">From Henderson to Nashville</h2>
              <dl className="kd-facts mt-8">
                {site.facts.map((x) => (
                  <div key={x.label}>
                    <dt>{x.label}</dt>
                    <dd>{x.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="max-w-[40rem] space-y-6 text-[1.1rem] leading-[1.75] text-white/75">
              {site.bio.long.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="kd-section">
          <div className="kd-wrap">
            <h2 className="kd-h2">The road so far</h2>
            <ol className="kd-timeline mt-8">
              {site.timeline.map((t) => (
                <li key={t.year}>
                  <time dateTime={t.year}>{t.year}</time>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </li>
              ))}
            </ol>
            <K href="/music" className="kyd-btn kyd-btn-ghost mt-9">
              Hear every release
            </K>
          </div>
        </section>

        <section className="kd-section border-y border-[color:var(--kyd-line)]" style={{ background: 'var(--kyd-ink)' }}>
          <div className="kd-wrap">
            <h2 className="kd-h2">In his words</h2>
            <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
              {site.quotes.map((q) => (
                <blockquote key={q.source} className="border-t border-[color:var(--kyd-hair)] pt-6">
                  <p className="kd-quote text-[1.35rem] text-white/90">&ldquo;{q.text}&rdquo;</p>
                  <cite className="kd-meta mt-5 block not-italic">{q.source}</cite>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="kd-section">
          <div className="kd-wrap kd-head">
            <h2 className="kd-h2">Photos</h2>
            <p className="kd-meta">{gallery.length} press photos, tap to enlarge</p>
          </div>
          <div className="mt-8 md:mx-auto md:max-w-[82rem] md:px-8">
            <Gallery photos={gallery} />
          </div>
        </section>

        <section className="kd-section border-t border-[color:var(--kyd-line)]" style={{ background: 'var(--kyd-ink)' }}>
          <div className="kd-wrap">
            <h2 className="kd-h2">In the press</h2>
            <ul className="kd-press mt-8">
              {press.map((p) => (
                <li key={p.url + p.title}>
                  <a href={p.url} target="_blank" rel="noreferrer">
                    <p className="kd-meta">
                      {p.outlet}, {p.date.slice(0, 4)}
                    </p>
                    <div>
                      <p className="kyd-condensed text-xl font-bold uppercase tracking-wide">{p.title}</p>
                      <p className="mt-1 text-[15px] text-white/55">{p.blurb}</p>
                    </div>
                    <Icon.out className="kd-go hidden md:block" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="kd-section">
          <Follow />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
