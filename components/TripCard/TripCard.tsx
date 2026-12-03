"use client";

import { LocalizedLink as Link } from "@/components/LocalizedLink/LocalizedLink";
import type { UpcomingTrip } from "@/lib/i18n/upcomingTrips";
import { formatTripDateRange } from "@/lib/trips";
import { useLocale } from "@/components/LocaleProvider/LocaleProvider";
import styles from "./TripCard.module.css";

function LocationIcon() {
  return (
    <svg
      className={styles.metaIcon}
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      className={styles.metaIcon}
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1Zm13 8H4v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9Z" />
    </svg>
  );
}

type TripCardProps = {
  trip: UpcomingTrip;
};

export function TripCard({ trip }: TripCardProps) {
  const { messages } = useLocale();
  const labels = messages.tripsPage ?? messages.upcomingTrips;
  const detailHref = trip.slug ? `/trips/${trip.slug}` : "/trips";
  const dateLabel =
    trip.dateFrom || trip.dateTo
      ? formatTripDateRange(trip.dateFrom, trip.dateTo)
      : "";

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <img
          src={trip.image}
          alt={trip.imageAlt || trip.title}
          className={styles.image}
          loading="lazy"
          decoding="async"
        />
        {dateLabel ? <span className={styles.dateBadge}>{dateLabel}</span> : null}
        {trip.price ? <span className={styles.priceBadge}>{trip.price}</span> : null}
      </div>

      <div className={styles.body}>
        <h3 className={`${styles.cardTitle} cooper-font`}>{trip.title}</h3>

        <p className={styles.location}>
          <LocationIcon />
          {trip.location}
        </p>

        {dateLabel ? (
          <p className={styles.dates}>
            <CalendarIcon />
            {messages.upcomingTrips.dateFromLabel} {trip.dateFrom}{" "}
            {messages.upcomingTrips.dateToLabel} {trip.dateTo}
          </p>
        ) : null}

        <div className={styles.actions}>
          <Link
            href={detailHref}
            className={`nav-link fgrotesk-font ${styles.primaryBtn}`}
          >
            {labels.viewDetails}
          </Link>
          <Link
            href="/contact"
            className={`nav-link fgrotesk-font ${styles.secondaryBtn}`}
          >
            {labels.askQuestion}
          </Link>
        </div>
      </div>
    </article>
  );
}
