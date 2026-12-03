"use client";

import { TripCard } from "@/components/TripCard/TripCard";
import { useLocale } from "@/components/LocaleProvider/LocaleProvider";
import type { UpcomingTrip } from "@/lib/i18n/upcomingTrips";
import styles from "./TripsListing.module.css";

function isUpcoming(trip: UpcomingTrip) {
  if (!trip.endsOn) return true;
  const end = new Date(`${trip.endsOn}T23:59:59`);
  return end >= new Date();
}

export function TripsListing() {
  const { messages } = useLocale();
  const page = messages.tripsPage;
  const trips = (messages.upcomingTrips.trips as UpcomingTrip[]).filter(
    (trip) => Boolean(trip.slug) && isUpcoming(trip),
  );

  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{page.eyebrow}</p>
          <h1 className={`${styles.title} cooper-font`}>{page.title}</h1>
          <p className={styles.subtitle}>{page.subtitle}</p>
          {page.subtitleNote ? (
            <p className={styles.subtitleNote}>{page.subtitleNote}</p>
          ) : null}
        </header>

        {trips.length > 0 ? (
          <div className={styles.grid}>
            {trips.map((trip) => (
              <TripCard key={trip.slug || trip.title} trip={trip} />
            ))}
          </div>
        ) : (
          <p className={styles.empty}>{page.emptyUpcoming}</p>
        )}
      </div>
    </section>
  );
}
