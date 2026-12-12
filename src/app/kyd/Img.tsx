import NextImage, { type ImageProps } from 'next/image';

/* Every photo on the site goes through here. The image optimizer's default
   quality (75) visibly smears skin and fabric in these photos, so the site
   asks for 90. next.config.ts has to allow that value in images.qualities. */
export const PHOTO_QUALITY = 90;

export default function Img(props: ImageProps) {
  // alt is required by ImageProps and arrives with the spread.
  return <NextImage quality={PHOTO_QUALITY} {...props} />;
}
