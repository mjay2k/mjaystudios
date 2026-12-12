'use client';

import Image from '@/app/kyd/Img';
import type { Photo } from '@/data/kyd/gallery';
import { useTheater } from './Theater';

/* Masonry of press photos. Each opens large in the site's modal. */
export default function Gallery({ photos }: { photos: Photo[] }) {
  const open = useTheater();
  return (
    <div className="kd-gallery">
      {photos.map((p) => (
        <button
          key={p.src}
          type="button"
          aria-label={`View larger: ${p.alt}`}
          onClick={() => open({ kind: 'photo', src: p.src, alt: p.alt, w: p.w, h: p.h })}
        >
          <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw" />
        </button>
      ))}
    </div>
  );
}
