'use client';

import { useEffect, useRef } from 'react';

/* Gigwell's "Book Now" form, embedded the way Gigwell's own snippet does it:
   a <gigwell-booking-form> element followed by their script, which finds that
   element and fills it with the form. Both are added after mount and kept
   out of React's tree, because the script rewrites the element it finds. */

export default function Gigwell({ agencyId }: { agencyId: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;

    const form = document.createElement('gigwell-booking-form');
    form.setAttribute('open-on-load', 'true');
    form.setAttribute('agency-id', agencyId);
    form.setAttribute('settings', 'default');

    const script = document.createElement('script');
    script.src = 'https://connect.gigwell.com/booknow/booknow.js';
    script.async = true;
    script.crossOrigin = 'anonymous';

    host.append(form, script);
    return () => {
      form.remove();
      script.remove();
      // The script keeps its state here; clear it so a remount starts clean.
      delete (window as { gwBookNow?: unknown }).gwBookNow;
    };
  }, [agencyId]);

  return <div ref={ref} className="min-h-[420px] border border-black/10 bg-white p-2" />;
}
