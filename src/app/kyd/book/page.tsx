import type { Metadata } from 'next';
import Image from '@/app/kyd/Img';
import Header from '../Header';
import SiteFooter from '../SiteFooter';
import Gigwell from './Gigwell';
import K from '../K';
import { site } from '@/data/kyd/site';
import { Icon } from '../icons';

export const metadata: Metadata = {
  title: 'Book Kentucky Dom',
  description: 'Book Kentucky Dom for festivals, fairs, rodeos, church and patriotic events, corporate and private shows, and appearances.',
  alternates: { canonical: '/book' },
};

export default function BookPage() {
  return (
    <>
      <Header overlay />
      <main>
        <section className="kd-book">
          <Image
            src="/kyd/press/born-and-raised-2-204.jpg"
            alt="Kentucky Dom with his arms out, a crowd behind him outside a barn"
            fill
            priority
            sizes="100vw"
          />
          <div className="kd-wrap kd-book-in md:!pb-24 md:!pt-44">
            <p className="kd-meta kd-rise">Shows, festivals, rodeos, events</p>
            <h1 className="kd-h1 kd-rise kd-rise-2 mt-3">Book Dom</h1>
            <p className="kd-lede kd-rise kd-rise-3 mt-5 !max-w-md">
              Full band or acoustic. Fairs, rodeos, patriotic and faith events, corporate, colleges, and private parties. Speaking and
              appearances too.
            </p>
            <div className="kd-rise kd-rise-4 mt-8 flex flex-wrap gap-3">
              <a href="#form" className="kyd-btn kyd-btn-gold">
                Send a booking request
              </a>
              <a href={`mailto:${site.contact.booking}?subject=Booking%20inquiry`} className="kyd-btn kyd-btn-ghost !normal-case !tracking-wide">
                <Icon.mail className="h-5 w-5" /> {site.contact.booking}
              </a>
            </div>
          </div>
        </section>

        <section className="kd-wrap pb-14 md:pb-20">
          <dl className="kd-facts md:!grid-cols-2 md:gap-x-14">
            <div>
              <dt>Based in</dt>
              <dd>{site.base}</dd>
            </div>
            <div>
              <dt>Label</dt>
              <dd>{site.contact.label}</dd>
            </div>
            <div>
              <dt>Management</dt>
              <dd>{site.contact.company}</dd>
            </div>
            <div>
              <dt>Press kit</dt>
              <dd>
                Bio and photos are on the{' '}
                <K href="/about" className="underline decoration-[color:var(--kyd-gold)] underline-offset-4 hover:text-[color:var(--kyd-gold-bright)]">
                  About page
                </K>
              </dd>
            </div>
          </dl>
        </section>

        <section id="form" className="scroll-mt-16" style={{ background: 'var(--kyd-paper)', color: 'var(--kyd-black)' }}>
          <div className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-20">
            <h2 className="kd-h2">Tell us about the show</h2>
            <p className="mt-4 text-black/65">
              The form is run by Gigwell, Dom&apos;s booking system. If it does not load, email{' '}
              <a href={`mailto:${site.contact.booking}?subject=Booking%20inquiry`} className="font-semibold underline underline-offset-4">
                {site.contact.booking}
              </a>
              .
            </p>
            <div className="mt-8">
              <Gigwell agencyId={site.ids.gigwellAgency} />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
