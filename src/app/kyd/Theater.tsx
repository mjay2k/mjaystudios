'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Image from '@/app/kyd/Img';
import { Icon } from './icons';

/* One modal for the whole site: plays a YouTube video or shows a photo large.
   Built on <dialog>, so focus trapping, Escape and the backdrop come from the
   browser. Links that open it are real links first (see WatchLink), so they
   still work if JavaScript has not loaded. */

type Item =
  | { kind: 'video'; id: string; title: string }
  | { kind: 'photo'; src: string; alt: string; w: number; h: number };

const TheaterContext = createContext<(item: Item) => void>(() => {});
export const useTheater = () => useContext(TheaterContext);

export const embedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;

export function TheaterProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [item, setItem] = useState<Item | null>(null);

  const open = useCallback((next: Item) => setItem(next), []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (item && !d.open) d.showModal();
    if (!item && d.open) d.close();
  }, [item]);

  return (
    <TheaterContext.Provider value={open}>
      {children}
      <dialog
        ref={ref}
        className="kyd-dialog"
        aria-label={item ? (item.kind === 'video' ? item.title : item.alt) : undefined}
        onClose={() => setItem(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setItem(null);
        }}
      >
        {item && (
          <>
            <div className="kyd-dialog-bar">
              <span>{item.kind === 'video' ? item.title : ''}</span>
              <button type="button" onClick={() => setItem(null)}>
                Close <Icon.close className="h-5 w-5" />
              </button>
            </div>
            {item.kind === 'video' ? (
              <div className="kyd-dialog-frame">
                <iframe
                  src={embedUrl(item.id)}
                  title={item.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            ) : (
              <>
                {/* Sized by height on screen (82% of the viewport), so tell the
                    browser the width that works out to; it then picks a file
                    no bigger than the photo will be shown. */}
                <Image
                  className="kyd-dialog-photo"
                  src={item.src}
                  alt={item.alt}
                  width={item.w}
                  height={item.h}
                  sizes={`min(100vw, ${Math.round((82 * item.w) / item.h)}vh)`}
                />
                <p className="kyd-dialog-cap">{item.alt}</p>
              </>
            )}
          </>
        )}
      </dialog>
    </TheaterContext.Provider>
  );
}

/* A link to the video on YouTube that opens the on-page player instead.
   Modifier-clicks keep their normal meaning (new tab, new window). */
export function WatchLink({
  id,
  title,
  className,
  children,
  label,
}: {
  id: string;
  title: string;
  className?: string;
  children: React.ReactNode;
  label?: string;
}) {
  const open = useTheater();
  return (
    <a
      href={`https://www.youtube.com/watch?v=${id}`}
      className={className}
      aria-label={label}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        open({ kind: 'video', id, title });
      }}
    >
      {children}
    </a>
  );
}
