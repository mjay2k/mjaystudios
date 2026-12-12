import type { Metadata, Viewport } from 'next';
import { Anton, Barlow, Barlow_Condensed } from 'next/font/google';
import './kyd.css';
import { site } from '@/data/kyd/site';
import { CartProvider } from './cart/CartProvider';
import CartDrawer from './cart/CartDrawer';
import { TheaterProvider } from './Theater';

// Heavy condensed display: the name, headlines, lyric.
const kydDisplay = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-kyd-display',
  display: 'swap',
});

// Workhorse sans for body copy.
const kydSans = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-kyd-sans',
  display: 'swap',
});

// Condensed companion for nav, labels, track titles.
const kydCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-kyd-condensed',
  display: 'swap',
});

const description =
  'Kentucky Dom is a country artist from Henderson, Kentucky. New single "Face Like Mine" is out now on Baste Records. Music, videos, booking.';

// The site is served at kentuckydom.com (see next.config.ts). Every page
// names that address as canonical, so the copy under mjaystudios.com/kyd is
// never the one search engines keep.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Kentucky Dom | Official site', template: '%s | Kentucky Dom' },
  description,
  applicationName: 'Kentucky Dom',
  icons: {
    icon: [
      { url: '/kyd/brand/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/kyd/brand/icon.png', sizes: '300x300', type: 'image/png' },
    ],
    shortcut: '/kyd/brand/icon-32.png',
    apple: '/kyd/brand/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'Kentucky Dom',
    title: 'Kentucky Dom',
    description: site.tagline,
    url: site.url,
    locale: 'en_US',
    images: [{ url: '/kyd/brand/share.jpg', width: 1200, height: 630, alt: 'Kentucky Dom tipping his hat in front of a truck' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kentucky Dom',
    description: site.tagline,
    images: ['/kyd/brand/share.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0a09',
  colorScheme: 'dark',
};

export default function KydLayout({ children }: { children: React.ReactNode }) {
  const page = <TheaterProvider>{children}</TheaterProvider>;
  return (
    <div className={`kyd ${kydDisplay.variable} ${kydSans.variable} ${kydCondensed.variable}`}>
      {site.features.store ? (
        <CartProvider>
          {page}
          <CartDrawer />
        </CartProvider>
      ) : (
        page
      )}
    </div>
  );
}
