// Kentucky Dom — single source of truth for identity, message, socials, contact.
// Sourced 2026-09-04 from kentuckydom.com, his socials, press, and streaming pages.
// Every direction and shared page imports from here.

export interface Social {
  id: 'facebook' | 'tiktok' | 'instagram' | 'youtube' | 'x';
  label: string;
  handle: string;
  url: string;
  count?: string;
  countLabel?: string;
  primary?: boolean;
}

export const site = {
  name: 'Kentucky Dom',
  shortName: 'KY Dom',
  realName: 'Dominique "Dom" Cosby',
  hometown: 'Henderson, Kentucky',
  base: 'Nashville, Tennessee',
  domain: 'kentuckydom.com',
  url: 'https://kentuckydom.com',

  // Launch switches. Flip `store` to true to bring back the Store nav item,
  // the cart button and the /store routes.
  features: {
    store: false,
  },

  // Email signup. Paste the Mailchimp embedded-form action URL here (Audience
  // > Signup forms > Embedded form; it looks like
  // https://xxxx.usX.list-manage.com/subscribe/post?u=...&id=...). While it is
  // empty the footer shows follow links instead of a form, so no address is
  // ever typed into a form that goes nowhere.
  newsletter: {
    action: '',
  },

  // The line he uses to describe himself on Facebook.
  tagline: 'A modern voice for traditional American values.',
  // Three-word creed from his TikTok bio.
  creed: ['Faith', 'Family', 'Freedom'],
  // Official video tagline from One For The Country.
  genreLine: 'Country music, inspired by God, family, faith and cowboy culture.',

  // Phrases he repeats in his daily videos. Use as headlines and stamps.
  catchphrases: [
    'Unapologetically American',
    'Make America Pray Again',
    'Make America Country Again',
    'God Ova Everything',
    'Pray for USA',
    'Imma Cowboy, Babay',
    'We All American',
  ],

  // The message, in plain language, for hero and about copy.
  message: {
    headline: 'God first. Country second. Family always.',
    sub: 'Kentucky-born country artist, cowboy, and entrepreneur with a simple message: keep the main things the main things.',
    pillars: [
      {
        title: 'God',
        text: 'Raised on prayer and the rod. Every song, every show, every post starts there.',
      },
      {
        title: 'Country',
        text: 'One nation, one flag, no hyphens. American made, and proud to say it out loud.',
      },
      {
        title: 'Family',
        text: 'A daddy named Country and a coal-mine mama. The people who raised him are the reason he sings.',
      },
    ],
  },

  // Bio blocks. Rewritten from the 2021 EPK and 2022-2026 press, brought current.
  bio: {
    short:
      'Kentucky Dom is a country artist from Henderson, Kentucky, blending country, folk and a hip-hop cadence into songs about faith, family, trucks, horses and the American flag. A Wrangler and Montana Silversmiths model, entrepreneur, and community leader, he has built an audience of more than half a million by saying what a lot of people think and few will say on camera.',
    long: [
      'Born and raised in Henderson, Kentucky, Dominique "Dom" Cosby spent eight years in music before he found his own sound. He managed artists, wrote for other people, and cut Christian hip-hop under the name Anno Domini. In 2020 he put on the hat, picked up the twang, and released "Big Ol\' Truck" as Kentucky Dom.',
      'Since then he has put out more than a dozen singles and the EP One For The Country, filmed videos at rodeos, tank ranges and small-town taverns, modeled for Wrangler and Montana Silversmiths, and become one of the most-followed independent country voices on Facebook. In 2026 he signed with Baste Records and released "Face Like Mine", co-written with Chris Wallin and Ira Dean.',
      'Off stage he runs ARK ND Entertainment. He founded the River City Rodeo in Evansville, Indiana, and, in 2012, the Tennis Bandits youth program, and he posts nearly every day about God, country and common sense. He calls himself a modern voice for traditional American values. Most days that just means telling the truth in a cowboy hat.',
    ],
  },

  // Things he has actually said, with sources, for pull quotes.
  quotes: [
    {
      text: 'Artists of color can still be about the country, rodeo and things of rural living. Life and music doesn\'t have to be determined by the color of your skin. You do not need to fit a certain stereotype to enjoy the things you love.',
      source: 'The Hype Magazine, 2022',
    },
    {
      text: 'I just want to bring my two personal cultures together as one to share with the world.',
      source: 'Straight Official Magazine, 2022',
    },
    {
      text: 'I want to make music that provides hope for people.',
      source: 'WAVE 3 News, 2016',
    },
  ],

  // Lyric excerpts from the featured single, cleared for promo use on his own site.
  featuredLyric: {
    lines: ['Why do you look so surprised?', 'Why\'s it gotta be so black and white?', 'You\'re lookin\' at me like it don\'t sound right', 'Comin\' from a face like mine'],
    song: 'Face Like Mine',
  },

  socials: [
    { id: 'facebook', label: 'Facebook', handle: '@kentuckydom', url: 'https://www.facebook.com/kentuckydom/', count: '553K', countLabel: 'followers', primary: true },
    { id: 'tiktok', label: 'TikTok', handle: '@kentuckydom', url: 'https://www.tiktok.com/@kentuckydom', count: '49K', countLabel: 'followers' },
    { id: 'instagram', label: 'Instagram', handle: '@kentuckydommusic', url: 'https://www.instagram.com/kentuckydommusic/', count: '52K', countLabel: 'followers' },
    { id: 'youtube', label: 'YouTube', handle: '@kentuckydom', url: 'https://www.youtube.com/@kentuckydom', count: '307K', countLabel: 'views' },
    { id: 'x', label: 'X', handle: '@kentucky_dom', url: 'https://x.com/kentucky_dom' },
  ] as Social[],

  streaming: [
    { id: 'spotify', label: 'Spotify', url: 'https://open.spotify.com/artist/0fyvEJ08jA3uFt239SbEBM' },
    { id: 'apple', label: 'Apple Music', url: 'https://music.apple.com/us/artist/kentucky-dom/1520836746' },
    { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@kentuckydom' },
    { id: 'deezer', label: 'Deezer', url: 'https://www.deezer.com/artist/99119652' },
    { id: 'amazon', label: 'Amazon Music', url: 'https://www.amazon.com/s?k=Kentucky+Dom&i=digital-music' },
  ] as const,

  ids: {
    spotifyArtist: '0fyvEJ08jA3uFt239SbEBM',
    appleArtist: '1520836746',
    youtubeChannel: 'UCVNo3BtjfXRYTYI9HsyOOCg',
    gigwellAgency: '422563',
  },

  contact: {
    email: 'Info@kentuckydom.com',
    booking: 'Info@kentuckydom.com',
    label: 'Baste Records',
    company: 'ARK ND Entertainment',
  },

  brand: {
    wordmark: '/kyd/brand/wordmark.png', // 840x162, cream on transparent — needs a dark ground
    icon: '/kyd/brand/icon.png', // 300x300, KY DOM mark
  },

  // Quick facts for the bio ledger. Every row restates something in bio.long
  // or the discography; nothing here is new information.
  facts: [
    { label: 'Hometown', value: 'Henderson, Kentucky' },
    { label: 'Based in', value: 'Nashville, Tennessee' },
    { label: 'Label', value: 'Baste Records' },
    { label: 'First single', value: "Big Ol' Truck, 2020" },
    { label: 'Modeled for', value: 'Wrangler, Montana Silversmiths' },
    { label: 'Founded', value: 'River City Rodeo (Evansville, Indiana), Tennis Bandits youth program' },
  ],

  // Career timeline for the About page. Dates come from releases.ts and bio.long.
  timeline: [
    { year: '2012', title: 'Tennis Bandits', text: 'Founds the Tennis Bandits youth program back home in Henderson.' },
    { year: '2020', title: "Big Ol' Truck", text: 'After eight years managing, writing and rapping as Anno Domini, he puts on the hat and releases his first single as Kentucky Dom. "Born & Raised" follows that fall.' },
    { year: '2021', title: 'We All American', text: 'Three singles in a year: "Tonka Tonka", "We All American" (video shot at a tank range in Uvalde, Texas) and "Guns & Hoses" for the first responders of the Evansville charity fight.' },
    { year: '2022', title: 'One For The Country', text: 'The six-track EP arrives, with a video shot at the River City Rodeo in Evansville, Indiana, the rodeo he founded.' },
    { year: '2023', title: 'Kick Back', text: 'Comes home to Henderson to film "Kick Back" with Coffey Anderson, then releases "Cowboy Hat" and "Cool Being Country".' },
    { year: '2026', title: 'Face Like Mine', text: 'Signs with Baste Records and releases "Face Like Mine", co-written with Chris Wallin and Ira Dean.' },
  ],

  // Hrefs are written the way they read on kentuckydom.com. The <K> link
  // component adds the /kyd prefix when the site is previewed under it.
  nav: [
    { label: 'Music', href: '/music' },
    { label: 'Videos', href: '/music#videos' },
    { label: 'Store', href: '/store', feature: 'store' as const },
    { label: 'About', href: '/about' },
    { label: 'Book', href: '/book' },
  ],
};

/** Nav items for features that are switched on. */
export const nav = site.nav.filter((n) => !('feature' in n) || site.features[n.feature!]);

