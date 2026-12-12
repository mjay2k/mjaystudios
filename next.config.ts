import type { NextConfig } from "next";

/* Kentucky Dom's site lives in this app under /kyd and is served at the root
   of his own domain. On these hosts "/music" is answered by /kyd/music and so
   on; the address bar never shows /kyd. `kyd.localhost` is for testing the
   same behaviour in dev (http://kyd.localhost:3000), `kyd.mjaystudios.com` is
   a spare staging address. Next strips the port before matching. */
const KYD_HOSTS = "(?:www\\.)?kentuckydom\\.com|kyd\\.mjaystudios\\.com|kyd\\.localhost";
const onKyd = [{ type: "host" as const, value: KYD_HOSTS }];

/* Folders under public/kyd. Their files keep the /kyd/... address on every
   host, so they must be left alone by the rules below. Add new asset folders
   here. */
const KYD_ASSETS = "art|banners|brand|press|products|profile";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["kyd.localhost"],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 750, 828, 1080, 1200, 1440, 1920, 2048, 2560, 3200],
    // 75 is the default everywhere; the Kentucky Dom site asks for 90 (src/app/kyd/Img.tsx).
    qualities: [75, 90],
  },
  async redirects() {
    return [
      // The design directions that were not chosen, and the old address of
      // the one that was. On his domain they go home; elsewhere to the preview.
      { source: "/kyd/:dir(nashville|unapologetic|front-porch)", has: onKyd, destination: "/", permanent: false },
      { source: "/:dir(nashville|unapologetic|front-porch)", has: onKyd, destination: "/", permanent: false },
      { source: "/kyd/:dir(nashville|unapologetic|front-porch)", destination: "/kyd", permanent: false },

      // On his domain the /kyd prefix is never part of a page address.
      { source: "/kyd", has: onKyd, destination: "/", permanent: true },
      { source: `/kyd/:path((?!(?:${KYD_ASSETS})/).*)`, has: onKyd, destination: "/:path", permanent: true },

      // Addresses from the WordPress site this replaces. The shop ones are
      // temporary because the store is coming back.
      { source: "/home", has: onKyd, destination: "/", permanent: true },
      { source: "/epk", has: onKyd, destination: "/about", permanent: true },
      { source: "/shop/:path*", has: onKyd, destination: "/", permanent: false },
      { source: "/product/:path*", has: onKyd, destination: "/", permanent: false },
      { source: "/product-category/:path*", has: onKyd, destination: "/", permanent: false },
      { source: "/:page(cart|checkout|my-account|cards|american-privilege-cards)", has: onKyd, destination: "/", permanent: false },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: onKyd, destination: "/kyd" },
        // Everything except Next's own files and anything already under /kyd
        // (its asset folders, and the result of the rule above, since these
        // rules chain).
        { source: "/:path((?!_next/|_vercel/|kyd(?:/|$)).*)", has: onKyd, destination: "/kyd/:path" },
      ],
      afterFiles: [
        // Serve the standalone Clabber cheat sheet at a clean /clabber URL.
        { source: "/clabber", destination: "/clabber/clabber-cheat-sheet.html" },
        // Serve the standalone Nashville Bride site at a clean /nashvillebride URL.
        { source: "/nashvillebride", destination: "/nashvillebride/index.html" },
        // Project Isles — the browser RPG. Built out of the the-isles-web repo
        // (`npm run deploy:site` there) into public/projectisles.
        { source: "/projectisles", destination: "/projectisles/index.html" },
        // Project Isles — the character builder. One self-contained file, authored
        // in the-isles-web under "Class Design/" and copied here by its deploy script.
        { source: "/projectisles-charbuilder", destination: "/projectisles-charbuilder/index.html" },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
