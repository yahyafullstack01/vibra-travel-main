import { catalogs, DEFAULT_LOCALE, type Locale } from "@/lib/i18n/catalog";
import type { UpcomingTrip } from "@/lib/i18n/upcomingTrips";

export function getTrips(locale: Locale = DEFAULT_LOCALE): UpcomingTrip[] {
  const section = catalogs[locale]?.upcomingTrips ?? catalogs[DEFAULT_LOCALE].upcomingTrips;
  return (section.trips as UpcomingTrip[]) ?? [];
}

export function getTripBySlug(
  slug: string,
  locale: Locale = DEFAULT_LOCALE,
): UpcomingTrip | undefined {
  return getTrips(locale).find((trip) => trip.slug === slug);
}

export function getAllTripSlugs(): string[] {
  return getTrips(DEFAULT_LOCALE)
    .map((trip) => trip.slug)
    .filter(Boolean);
}

/** Trips that have not ended yet (or have no endsOn). */
export function getUpcomingTrips(locale: Locale = DEFAULT_LOCALE): UpcomingTrip[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return getTrips(locale).filter((trip) => {
    if (!trip.endsOn) return true;
    const end = new Date(`${trip.endsOn}T23:59:59`);
    return end >= today;
  });
}

export function getPastTrips(locale: Locale = DEFAULT_LOCALE): UpcomingTrip[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return getTrips(locale).filter((trip) => {
    if (!trip.endsOn) return false;
    const end = new Date(`${trip.endsOn}T23:59:59`);
    return end < today;
  });
}

export function formatTripDateRange(from: string, to: string) {
  return `${from} – ${to}`;
}
