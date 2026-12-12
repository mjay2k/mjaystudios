// Press photos in /public/kyd/press. Dimensions baked in so next/image can
// reserve space without measuring. `tags` help each direction pick a mood.

export interface Photo {
  src: string;
  w: number;
  h: number;
  alt: string;
  tags: ('horse' | 'field' | 'barn' | 'denim' | 'dress' | 'studio' | 'bar' | 'crew' | 'portrait' | 'sky' | 'flag' | 'night' | 'truck')[];
}

export const photos: Photo[] = [
  { src: '/kyd/press/dom-goebel-29-mj.jpg', w: 1483, h: 1483, alt: 'Kentucky Dom in a sherpa-lined Wrangler denim jacket and black hat, leaning on hay bales in a barn', tags: ['barn', 'denim', 'portrait'] },
  { src: '/kyd/press/kentucky-dom-9.jpg', w: 1600, h: 2405, alt: 'Kentucky Dom on horseback under a big cloudy sky', tags: ['horse', 'field', 'sky', 'portrait'] },
  { src: '/kyd/press/kentucky-dom-8.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom riding across an open field, clouds overhead', tags: ['horse', 'field', 'sky'] },
  { src: '/kyd/press/kentucky-dom-7.jpg', w: 1600, h: 2406, alt: 'Kentucky Dom sitting tall on a bay horse in a plowed field', tags: ['horse', 'field', 'sky', 'portrait'] },
  { src: '/kyd/press/kentucky-dom-12.jpg', w: 1600, h: 2240, alt: 'Kentucky Dom on horseback, teal sky, second rider in the distance', tags: ['horse', 'field', 'sky', 'portrait'] },
  { src: '/kyd/press/kentucky-dom-149.jpg', w: 1600, h: 1065, alt: 'Kentucky Dom smiling beside a horse in a barn, American flag behind', tags: ['horse', 'barn'] },
  { src: '/kyd/press/kentucky-dom-3.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom in a white pearl-snap shirt petting a horse', tags: ['horse', 'field'] },
  { src: '/kyd/press/kentucky-dom-19.jpg', w: 1600, h: 1065, alt: 'Kentucky Dom leaning on a fence post at golden hour', tags: ['field', 'portrait'] },
  { src: '/kyd/press/dom-goebel-1.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom in denim by a red barn and hay bales', tags: ['barn', 'denim'] },
  { src: '/kyd/press/bluegrass-uk-11.jpg', w: 1600, h: 2405, alt: 'Kentucky Dom in a black hat and burgundy jacquard tux jacket stepping out of a truck', tags: ['dress', 'portrait'] },
  { src: '/kyd/press/bluegrass-uk-2.jpg', w: 1600, h: 2405, alt: 'Kentucky Dom in a tux jacket outside a red-and-grey storefront', tags: ['dress', 'portrait'] },
  { src: '/kyd/press/dom-refinery-1.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom in a plaid shirt with coffee at a cafe table', tags: ['portrait'] },
  { src: '/kyd/press/dom-st-louis-41.jpg', w: 1600, h: 1065, alt: 'Kentucky Dom with his boots up in a recording studio', tags: ['studio'] },
  { src: '/kyd/press/born-and-raised-1.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom playing a log drum kit in a vineyard', tags: ['field', 'crew'] },
  { src: '/kyd/press/born-and-raised-2-129.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom and the Born & Raised video crew in a barn', tags: ['barn', 'crew'] },
  { src: '/kyd/press/tonka-tonka-bts-52.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom at a card table in a tavern, Tonka Tonka video shoot', tags: ['bar', 'crew'] },
  // Added for launch, 2026-12: pulled from the old site's EPK library before it went offline.
  { src: '/kyd/press/bluegrass-uk-8.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom tipping a black hat in a burgundy tux jacket, standing in front of a truck', tags: ['dress', 'truck'] },
  { src: '/kyd/press/bluegrass-uk-19.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom in a burgundy tux jacket behind the wheel of a truck, looking back over his shoulder', tags: ['dress', 'truck'] },
  { src: '/kyd/press/bluegrass-uk-6.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom standing in front of a truck by a riverbank', tags: ['dress', 'truck', 'field'] },
  { src: '/kyd/press/dom-st-louis-52.jpg', w: 1600, h: 1065, alt: 'Black and white portrait of Kentucky Dom in a studio hallway lined with framed records', tags: ['studio', 'portrait'] },
  { src: '/kyd/press/dom-st-louis-7.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom talking with a producer at a mixing console', tags: ['studio', 'crew'] },
  { src: '/kyd/press/kentucky-dom-96.jpg', w: 1600, h: 1065, alt: 'Close portrait of Kentucky Dom in a grey hat and mirrored sunglasses', tags: ['portrait', 'barn', 'flag'] },
  { src: '/kyd/press/kentucky-dom-98.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom leaning on a barn post beside an American flag', tags: ['barn', 'flag'] },
  { src: '/kyd/press/kentucky-dom-141.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom brushing a buckskin horse in a barn', tags: ['horse', 'barn'] },
  { src: '/kyd/press/kentucky-dom-114.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom on a fence rail with his fist raised under a big sky', tags: ['field', 'sky'] },
  { src: '/kyd/press/kentucky-dom-50.jpg', w: 1600, h: 2240, alt: 'Kentucky Dom riding a horse toward the camera across a field', tags: ['horse', 'field', 'sky', 'portrait'] },
  { src: '/kyd/press/tonka-tonka-bts-110.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom laughing with his arms wide at a tavern card table', tags: ['bar', 'crew'] },
  { src: '/kyd/press/tonka-tonka-bts-156.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom standing in a small-town street at night between two trucks with their headlights on', tags: ['night', 'truck'] },
  { src: '/kyd/press/tonka-tonka-bts-53.jpg', w: 1600, h: 2406, alt: 'Kentucky Dom in a floral western shirt inside a tavern', tags: ['bar', 'portrait'] },
  { src: '/kyd/press/born-and-raised-2-204.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom with his arms out, a crowd behind him outside a barn', tags: ['barn', 'crew', 'denim'] },
  { src: '/kyd/press/born-and-raised-2-198.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom dancing in front of friends and family outside a barn', tags: ['barn', 'crew', 'denim'] },
  { src: '/kyd/press/dom-goebel-39.jpg', w: 1600, h: 1064, alt: 'Close portrait of Kentucky Dom in a denim jacket beside hay bales', tags: ['barn', 'denim', 'portrait'] },
  { src: '/kyd/press/dom-goebel-208.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom leaning on a red Farmall tractor', tags: ['barn'] },
  { src: '/kyd/press/born-and-raised-2-315.jpg', w: 1600, h: 1064, alt: 'Kentucky Dom in a denim jacket against a wood wall on a video set', tags: ['denim', 'crew'] },
];

export const photo = (file: string) => photos.find((p) => p.src.endsWith('/' + file))!;

export const byTag = (tag: Photo['tags'][number]) => photos.filter((p) => p.tags.includes(tag));
export const portrait = photos.filter((p) => p.h > p.w);
export const landscape = photos.filter((p) => p.w > p.h);
