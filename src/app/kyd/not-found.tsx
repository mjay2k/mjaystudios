import Image from '@/app/kyd/Img';
import Header from './Header';
import K from './K';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <Header overlay />
      <main className="kd-book min-h-[100svh]">
        <Image
          src="/kyd/press/tonka-tonka-bts-156.jpg"
          alt="Kentucky Dom standing in a small-town street at night between two trucks with their headlights on"
          fill
          priority
          sizes="100vw"
          className="!object-[50%_60%]"
        />
        <div className="kd-wrap kd-book-in flex min-h-[100svh] flex-col justify-end md:justify-center">
          <p className="kd-meta">Error 404</p>
          <h1 className="kd-h1 mt-3">Wrong turn</h1>
          <p className="kd-lede mt-5 !max-w-md">That page is not here. It may have moved when the site was rebuilt.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <K href="/" className="kyd-btn kyd-btn-gold">
              Go to the home page
            </K>
            <K href="/music" className="kyd-btn kyd-btn-ghost">
              Hear the music
            </K>
          </div>
        </div>
      </main>
    </>
  );
}
