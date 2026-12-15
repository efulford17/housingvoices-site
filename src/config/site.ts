// Site-wide settings. Edit values here; everything else reads from this file.
// Anything marked TODO still needs a real value from Ed.

export const site = {
  name: 'Housing Voices',
  tagline: "Oregon's housing crisis, one honest conversation at a time.",
  description:
    'Housing Voices is a weekly Oregon housing podcast. Co-hosts Bre Irish and Marty Fulford talk with the builders, officials, advocates and neighbors working on Oregon’s housing crisis, and what you can do about it.',
  url: 'https://housingvoices.com',
  releaseDay: 'Tuesdays',
  email: '', // TODO: public contact email, e.g. hello@housingvoices.com

  // The episode entered in the Webby Awards. Shown first on the home page.
  // Confirmed by Ed, Dec 12 2026: HV08, Jamie McLeod-Skinner
  featuredEpisode: 'hv08',
  featuredLabel: 'Featured episode',

  feeds: {
    castos: 'https://feeds.castos.com/nv4dx',
    youtubeChannelId: 'UCm4FbmHNN871xDoTI39BW7Q',
  },

  listen: {
    youtube: 'https://www.youtube.com/@housingvoices',
    apple: 'https://podcasts.apple.com/us/podcast/housing-voices/id1895501167',
    spotify: 'https://open.spotify.com/show/0Ek6WnLbU7UclMSGcCPMQf',
    castos: 'https://housingvoices.castos.com',
    rss: 'https://feeds.castos.com/nv4dx',
  },

  // Confirmed in "HV Social Handles.txt" (Nov 2026)
  social: {
    youtube: 'https://www.youtube.com/@housingvoices',
    facebook: 'https://www.facebook.com/HousingVoices',
    instagram: 'https://www.instagram.com/housingvoices',
    tiktok: 'https://www.tiktok.com/@housingvoices',
  },
};

export const hosts = [
  {
    name: 'Marty Fulford',
    role: 'Co-host',
    photo: '/images/marty.jpg?v=20261214',
    bio: [
      'Marty Fulford co-hosts Housing Voices, where she asks the practical questions: what a policy means for a family trying to buy a first home, a renter facing a rent increase, or a neighbor without a home at all.',
      'She is the principal broker and owner of Fulhouse Realty, LLC, a Corvallis brokerage serving Benton and Linn counties, and has lived and worked in the region for more than 20 years.',
      'Marty serves on the Board of Directors of Corvallis Housing First, where she helped guide the real estate decisions behind Third Street Commons. That work earned her the organization’s 2026 Housing Hero Award. She also serves on the board of Vina Moses, is president of the Corvallis Business Network, and is a Leadership Corvallis alum.',
      'Her commitment traces back to childhood years in Turkey, where she saw poverty up close. As she puts it, helping people find shelter is a natural extension of helping them find a home.',
    ],
    // Vina Moses and Turkey line approved by Ed (Dec 12 2026).
  },
  {
    name: 'Bre Irish',
    role: 'Co-host',
    photo: '/images/bre.jpg?v=20261214',
    bio: [
      'Bre Irish co-hosts Housing Voices, where she digs into the policy behind the headlines: who wrote it, how it is funded, and whether it actually reaches the people it was meant to help.',
      'Bre spent more than eight years with U.S. Senator Ron Wyden. She started as an intern in his Eugene office, served as a staff assistant, worked as a legislative aide on Capitol Hill, and returned to Oregon as a field representative from 2023 to 2025. Along the way she covered education policy through the pandemic and worked directly with constituents and local leaders on how federal programs land on the ground.',
      'Raised in southern Oregon, Bre knows housing insecurity firsthand: her own family went through it in 2008. She has continued her civic work in the mid-valley on renter protections and data privacy, and in 2026 she was a candidate for Corvallis City Council, Ward 1.',
      'On Housing Voices, Bre is the one who can ask a legislator about the fine print, translate a funding formula for listeners, and connect a local story to the state and federal policy behind it.',
    ],
    // Council run and 2008 story approved by Ed (Dec 12 2026). Current job title unknown, so none is listed.
  },
];

// Kat's About block sits after the hosts and before Ed (Ed, Dec 14 2026).
export const social = {
  name: 'Kat Fulford',
  role: 'Social Media',
  photo: '/images/kat.jpg?v=20261214',
  bio: [
    'Kathryn “Kat” Fulford is a business professional and natural connector with a passion for bringing people together. She has worked in and managed several small businesses, so she knows the dedication, creativity and teamwork it takes to build something meaningful. Today she is general manager of a local coffee house, and she has several years of experience in event coordination, creating experiences that unite people and strengthen communities.',
    'At Housing Voices, Kat leads social media. She brings her creativity, personality and love of storytelling so the conversation keeps going after the microphones turn off. She believes that behind every business, home and community is a story worth sharing.',
  ],
};

export const founder = {
  name: 'Ed Fulford',
  role: 'Executive Producer',
  photo: '/images/ed.jpg',
  bio: [
    'Ed Fulford is the executive producer of Housing Voices. He sets the show’s direction and keeps each conversation focused on the housing questions that matter most to Oregon communities.',
    'He spent more than 40 years in technology and governance, retiring from HP Inc. as a global cybersecurity director. He is a Benton County Planning Commissioner and chairs the commission’s Regional Housing Subcommittee, whose interviews with community leaders became the seed of this show.',
  ],
};

// Show music block sits after Ed on the About page (Ed, Dec 14 2026).
export const music = {
  name: 'Karen DeWolfe and Adrian Kriz',
  role: 'Show Music',
  photo: '/images/brutal-bridges.jpg',
  photoAlt: 'The Brutal Bridges Band playing on stage, May 2026',
  bio: [
    'Karen DeWolfe and Adrian “AJ” Kriz are the musicians behind the Housing Voices theme. Both play in the Brutal Bridges Band, a Corvallis group of singer-songwriters who mix indie folk, rockabilly and alt-country with a little funk.',
    'Adrian sings and plays guitar. Karen sings and plays guitar and trumpet. You can catch the band at venues around the Willamette Valley.',
    'They are also regulars at the SAGE Concert Series, the Corvallis Environmental Center’s summer concerts at Starker Arts Park, which raise money for the center’s work in the community.',
  ],
  link: { label: 'Hear the Brutal Bridges Band on Bandcamp', url: 'https://thebbb-thelonelyroses-ajkriz.bandcamp.com' },
};

// Team & credits tiles, in display order (Ed, Dec 13 2026).
export const team = [
  { name: 'Marty Fulford', role: 'Co-host' },
  { name: 'Bre Irish', role: 'Co-host' },
  { name: 'Kat Fulford', role: 'Social Media' },
  { name: 'Ed Fulford', role: 'Executive Producer' },
  { name: 'Karen DeWolfe', role: 'Show Music' },
  { name: 'Adrian Kriz', role: 'Show Music' },
];

export const founding = [
  { name: 'Liz Irish', role: 'Founding contributor who helped launch the show' },
];

// Season 1 "Housing Foundations" buckets, as Marty lists them in the HV Intro (~02:49).
export const buckets = [
  'Legislative & Finance',
  'Climate & Environment',
  'Workforce Housing',
  'Development & Infrastructure',
  'Mental Health',
  'Homelessness / Houselessness',
  'Seniors',
  'People with Disabilities',
];
