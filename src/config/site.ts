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
    name: 'Bre Irish',
    role: 'Co-host',
    photo: '/images/bre.jpg',
    bio: [
      'Bre Irish co-hosts Housing Voices, where she digs into the policy behind the headlines: who wrote it, how it is funded, and whether it actually reaches the people it was meant to help.',
      'Bre spent more than eight years with U.S. Senator Ron Wyden. She started as an intern in his Eugene office, served as a staff assistant, worked as a legislative aide on Capitol Hill, and returned to Oregon as a field representative from 2023 to 2025. Along the way she covered education policy through the pandemic and worked directly with constituents and local leaders on how federal programs land on the ground.',
      'On Housing Voices, Bre is the one who can ask a legislator about the fine print, translate a funding formula for listeners, and connect a local story to the state and federal policy behind it.',
    ],
    // Left out until Bre decides: her Corvallis City Council run, the 2008 housing story, current job title.
    open: 'Bre to confirm: mention of her council run, her 2008 housing story, and her current job title are left out for now.',
  },
  {
    name: 'Marty Fulford',
    role: 'Co-host',
    photo: '/images/marty.jpg',
    bio: [
      'Marty Fulford co-hosts Housing Voices, where she asks the practical questions: what a policy means for a family trying to buy a first home, a renter facing a rent increase, or a neighbor without a home at all.',
      'She is the principal broker and owner of Fulhouse Realty, LLC, a Corvallis brokerage serving Benton and Linn counties, and has lived and worked in the region for more than 20 years.',
      'Marty serves on the Board of Directors of Corvallis Housing First, where she helped guide the real estate decisions behind Third Street Commons. That work earned her the organization’s 2026 Housing Hero Award. She is also president of the Corvallis Business Network and a Leadership Corvallis alum.',
    ],
    // Left out until Marty confirms: Vina Moses board seat, the Turkey reference.
    open: 'Marty to confirm: her Vina Moses board seat and the line about her childhood years abroad are left out for now.',
  },
];

export const founder = {
  name: 'Ed Fulford',
  role: 'Founder & Executive Producer',
  photo: '/images/ed.jpg',
  bio: [
    'Ed Fulford founded Housing Voices and serves as its executive producer. He sets the show’s direction and keeps each conversation focused on the housing questions that matter most to Oregon communities.',
    'He spent more than 40 years in technology and governance, retiring from HP Inc. as a global cybersecurity director. He is a Benton County Planning Commissioner and chairs the commission’s Regional Housing Subcommittee, whose interviews with community leaders became the seed of this show.',
  ],
};

export const team = [
  { name: 'Ed Fulford', role: 'Founder & Executive Producer' },
  { name: 'Kat Fulford', role: 'Social Media' },
  { name: 'Adrian Kriz', role: 'Music (all Housing Voices music)' },
  { name: 'Karen DeWolfe', role: 'Music (all Housing Voices music)' },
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
