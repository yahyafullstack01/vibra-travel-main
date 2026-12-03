export type UpcomingTripSection = {
  title: string;
  items: string[];
};

export type TripIncluded = {
  accommodation: string;
  padelCoaching: string;
  matchPlay: string;
  eventTickets: string;
  meals: string;
  transfers: string;
  activities: string;
  other: string;
};

export type TripNotIncluded = {
  flights: string;
  travelInsurance: string;
  mealsDrinks: string;
  personalExpenses: string;
  other: string;
};

export type TripPadel = {
  club: string;
  coachingHours: string;
  matchPlayHours: string;
  tournament: string;
  coaches: string;
  level: string;
  additional: string;
};

export type TripItineraryDay = {
  day: string;
  date: string;
  description: string;
};

export type TripAccommodation = {
  hotelName: string;
  hotelType: string;
  location: string;
  roomArrangement: string;
  breakfast: string;
  description: string;
  website: string;
  images: string[];
};

export type TripStandardPackage = {
  pricePerPerson: string;
  roomArrangement: string;
  deposit: string;
  balancePayment: string;
  balanceDueDate: string;
};

export type TripExtra = {
  name: string;
  price: string;
  notes: string;
};

export type TripFaq = {
  question: string;
  answer: string;
};

export type TripMedia = {
  gallery: string[];
  video?: string;
};

/** Full structure for /trips/[slug] detail pages */
export type TripDetails = {
  overview: {
    duration: string;
    pricePerPerson: string;
    currency: string;
    maxGroupSize: string;
  };
  about: string[];
  included: TripIncluded;
  notIncluded: TripNotIncluded;
  padel: TripPadel;
  itinerary: TripItineraryDay[];
  accommodation: TripAccommodation;
  booking: {
    standardPackage: TripStandardPackage;
    extras: TripExtra[];
  };
  faqs: TripFaq[];
  media: TripMedia;
};

export type UpcomingTrip = {
  /** URL slug for /trips/[slug] */
  slug: string;
  title: string;
  subtitle?: string;
  intro?: string[];
  location: string;
  dateFrom: string;
  dateTo: string;
  /** ISO date (YYYY-MM-DD) used to split previous vs upcoming */
  endsOn?: string;
  price: string;
  deposit: string;
  image: string;
  imageAlt: string;
  /** WeTravel trip page / booking URL */
  href: string;
  /**
   * Optional WeTravel embed checkout UUID from Promote → Embed.
   * When set, Book Now opens checkout as an overlay on vibratravel.com.
   */
  wetravelUuid?: string;
  /** Optional WeTravel organizer uid from the embed snippet */
  wetravelUid?: string;
  sections: UpcomingTripSection[];
  /** Structured content for the trip detail page */
  details?: TripDetails;
};
