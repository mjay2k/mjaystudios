import Image from '@/app/kyd/Img';
import { site } from '@/data/kyd/site';
import { Icon } from './icons';

/* Facebook is where his audience lives, so it gets the photo and the big
   number. The other channels read as a short ledger beside it. */

export default function Follow() {
  const primary = site.socials.find((s) => s.primary)!;
  const rest = site.socials.filter((s) => s !== primary);

  return (
    <div className="kd-follow md:mx-auto md:max-w-[82rem] md:px-8">
      <div className="kd-follow-head px-4 md:px-0">
        <h2 className="kd-h2">Follow Dom</h2>
        <p className="kd-lede mt-4">
          He posts nearly every day about God, country and common sense. Most of the conversation happens on Facebook.
        </p>
      </div>
      <a href={primary.url} target="_blank" rel="noreferrer" className="kd-fb group">
        <Image
          src="/kyd/press/tonka-tonka-bts-110.jpg"
          alt="Kentucky Dom laughing with his arms wide at a tavern card table"
          fill
          sizes="(min-width: 1024px) 720px, 100vw"
        />
        <p className="kd-fb-count">{primary.count}</p>
        <p className="kyd-condensed mt-3 flex items-center gap-2 text-lg font-bold uppercase tracking-[0.12em]">
          <Icon.facebook className="h-5 w-5" /> {primary.countLabel} on {primary.label}
        </p>
        <span className="kyd-btn kyd-btn-gold mt-6 self-start">
          Follow on Facebook <Icon.out className="h-4 w-4" />
        </span>
      </a>
      <ul className="kd-socials">
        {rest.map((s) => {
          const I = Icon[s.id as keyof typeof Icon];
          return (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noreferrer">
                <I className="h-6 w-6" />
                <span>
                  <b>{s.label}</b>
                  <small>{s.handle}</small>
                </span>
                <span className="kd-count">{s.count ? `${s.count} ${s.countLabel}` : ''}</span>
                <Icon.out className="kd-go" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
