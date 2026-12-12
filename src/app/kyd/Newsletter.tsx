import { site } from '@/data/kyd/site';
import { Icon } from './icons';

/* Email signup, posted straight to the Mailchimp list named in
   site.newsletter.action. Until that is filled in there is no form at all:
   the footer points to the two places a new release is announced first. */

export default function Newsletter() {
  const { action } = site.newsletter;

  if (!action) {
    const facebook = site.socials.find((s) => s.id === 'facebook')!;
    return (
      <div className="mt-4 flex flex-wrap gap-2">
        <a href={site.streaming[0].url} target="_blank" rel="noreferrer" className="kyd-btn kyd-btn-gold kyd-btn-sm">
          <Icon.spotify className="h-4 w-4" /> Follow on Spotify
        </a>
        <a href={facebook.url} target="_blank" rel="noreferrer" className="kyd-btn kyd-btn-ghost kyd-btn-sm">
          <Icon.facebook className="h-4 w-4" /> Follow on Facebook
        </a>
      </div>
    );
  }

  return (
    <form action={action} method="post" target="_blank" className="mt-4 flex max-w-sm">
      <label htmlFor="kyd-email" className="sr-only">
        Email address
      </label>
      <input
        id="kyd-email"
        type="email"
        name="EMAIL"
        required
        autoComplete="email"
        placeholder="Email address"
        className="min-w-0 flex-1 border border-white/20 bg-white/5 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-[color:var(--kyd-gold-bright)]"
      />
      <button type="submit" className="kyd-btn kyd-btn-gold !px-4 !py-2.5 !text-[13px]">
        Sign up
      </button>
    </form>
  );
}
