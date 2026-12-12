'use client';

import Link from 'next/link';
import { useSyncExternalStore, type ComponentProps } from 'react';

/* Internal link. Hrefs are written the way they read on kentuckydom.com
   ("/music", "/book"). When the site is being viewed under the /kyd path
   prefix instead (mjaystudios.com/kyd, localhost:3000/kyd), the prefix is
   added after hydration so the preview keeps working. The server always
   renders the clean href, which is the right one for the live domain. */

const subscribe = () => () => {};
const underPrefix = () => /^\/kyd(\/|$)/.test(window.location.pathname);

export function usePrefix() {
  return useSyncExternalStore(subscribe, underPrefix, () => false) ? '/kyd' : '';
}

export const prefixed = (prefix: string, href: string) => (prefix ? (href === '/' ? prefix : prefix + href) : href);

export default function K({ href, ...rest }: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) {
  const prefix = usePrefix();
  return <Link href={prefixed(prefix, href)} {...rest} />;
}
