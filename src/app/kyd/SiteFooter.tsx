import Image from '@/app/kyd/Img';
import { site, nav } from '@/data/kyd/site';
import { Icon } from './icons';
import K from './K';
import Newsletter from './Newsletter';

export default function SiteFooter() {
  return (
    <footer className="kd-footer">
      <div className="kd-wrap py-14 md:py-20">
        <div className="kd-footer-grid">
          <div>
            <Image src={site.brand.wordmark} alt="Kentucky Dom" width={280} height={54} className="h-9 w-auto" />
            <p className="kd-quote mt-5 max-w-sm text-xl text-white/75">{site.tagline}</p>
            <h2 className="mt-9">{site.newsletter.action ? 'New music, in your inbox' : 'Hear new music first'}</h2>
            <Newsletter />
          </div>

          <div className="kd-footer-cols">
            <nav aria-label="Footer">
              <h2>Site</h2>
              <ul>
                <li>
                  <K href="/">Home</K>
                </li>
                {nav.map((n) => (
                  <li key={n.label}>
                    <K href={n.href}>{n.label}</K>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2>Follow</h2>
              <ul>
                {site.socials.map((s) => {
                  const I = Icon[s.id as keyof typeof Icon];
                  return (
                    <li key={s.id}>
                      <a href={s.url} target="_blank" rel="noreferrer">
                        <I /> {s.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <h2>Listen</h2>
              <ul>
                {site.streaming.map((s) => (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="kd-footer-base">
          <p>
            © {new Date().getFullYear()} Kentucky Dom, {site.contact.company}. Booking:{' '}
            <a href={`mailto:${site.contact.booking}`}>{site.contact.booking}</a>
          </p>
          <p>
            Site by{' '}
            <a href="https://mjaystudios.com" target="_blank" rel="noreferrer">
              mJay Studios
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
