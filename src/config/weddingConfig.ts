export interface BackgroundMusicConfig {
  src: string;
  title: string;
  subtitle: string;
}

export interface OptionalWeddingDetails {
  /** Leave empty ("") to keep hidden until confirmed */
  nikahTime?: string;
  walimaTime?: string;
  groomParents?: string;
  brideParents?: string;
  contactPhone?: string;
  whatsappRsvpNumber?: string;
  additionalCeremonyNotes?: string;
}

export interface WeddingConfig {
  occasion: string;
  occasionShort: string;
  groomName: string;
  groomNickname: string;
  brideName: string;
  brideNickname: string;
  weddingDate: string; // ISO 8601 in Asia/Kolkata (+05:30)
  weddingDateDisplay: string;
  weddingDateUpper: string;
  weddingDateDotted: string;
  weddingDay: string;
  weddingDayUpper: string;
  timezone: string;
  venueName: string;
  venueShortLocation: string;
  venueAddress: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  heroCoupleImage: string;
  heroCoupleFallback: string;
  invitationCardImage: string;
  backgroundMusic: BackgroundMusicConfig;
  optionalDetails: OptionalWeddingDetails;
}

export const weddingConfig: WeddingConfig = {
  occasion: 'NIKKAH & WALIMA RECEPTION',
  occasionShort: 'NIKKAH & WALIMA',
  groomName: 'S. Syed Mohammed',
  groomNickname: 'ASIF',
  brideName: 'T. Shajathi',
  brideNickname: 'SHAJU',

  // Target: 31 January 2027, 00:00:00 Asia/Kolkata
  weddingDate: '2027-01-31T00:00:00+05:30',
  weddingDateDisplay: '31 January 2027',
  weddingDateUpper: '31 JANUARY 2027',
  weddingDateDotted: '31 . 01 . 2027',
  weddingDay: 'Sunday',
  weddingDayUpper: 'SUNDAY',
  timezone: 'Asia/Kolkata',

  venueName: 'Shri Saravanaa Kalyana Mahal',
  venueShortLocation: 'Salem, Tamil Nadu',
  venueAddress: 'Sithanur, Mallamooppampatti, Salem, Tamil Nadu, India.',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shri%20Saravanaa%20Kalyana%20Mahal%2C%20Sithanur%2C%20Mallamooppampatti%2C%20Salem',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Shri+Saravanaa+Kalyana+Mahal,+Sithanur,+Mallamooppampatti,+Salem,+Tamil+Nadu&output=embed',

  heroCoupleImage: '/assets/images/nikah-hero.jpg',
  heroCoupleFallback: '/assets/images/nikah.png',
  invitationCardImage: '/assets/images/weds-invitation-card.png',

  backgroundMusic: {
    src: '/assets/audio/music-background.mp3',
    title: 'Blessed Union — Wedding Instrumental',
    subtitle: 'Asif & Shaju · Nikah & Walima',
  },

  // Unknown details remain empty so they are cleanly hidden unless configured later
  optionalDetails: {
    nikahTime: '',
    walimaTime: '',
    groomParents: '',
    brideParents: '',
    contactPhone: '',
    whatsappRsvpNumber: '',
    additionalCeremonyNotes: '',
  },
};
