"use client";

import { LocalizedLink as Link } from "@/components/LocalizedLink/LocalizedLink";
import { TripCard } from "@/components/TripCard/TripCard";
import type { UpcomingTrip } from "@/lib/i18n/upcomingTrips";
import { useLocale } from "@/components/LocaleProvider/LocaleProvider";
import { WETRAVEL_PROFILE_URL } from "@/lib/wetravel";
import styles from "./UpcomingTrips.module.css";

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

function formatTripDates(from: string, to: string) {
  return `${from} – ${to}`;
}

function isPastTrip(trip: UpcomingTrip) {
  if (!trip.endsOn) return false;
  const end = new Date(`${trip.endsOn}T23:59:59`);
  return end < new Date();
}

function isUpcomingTrip(trip: UpcomingTrip) {
  if (!trip.endsOn) return Boolean(trip.slug);
  const end = new Date(`${trip.endsOn}T23:59:59`);
  return end >= new Date() && Boolean(trip.slug);
}

export function UpcomingTrips() {
  const { messages } = useLocale();
  const section = messages.upcomingTrips;
  const allTrips = section.trips as UpcomingTrip[];
  const upcomingTrips = allTrips.filter(isUpcomingTrip);
  const previousTrips = allTrips.filter(isPastTrip);

  return (
    <section className={styles.section} id="upcoming-trips">
      <div className={styles.content}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>{section.eyebrow}</p>
          <h2 className={`${styles.title} cooper-font`}>{section.title}</h2>
          {section.subtitle ? (
            <p className={styles.subtitle}>{section.subtitle}</p>
          ) : null}
          {"subtitleNote" in section && section.subtitleNote ? (
            <p className={styles.subtitle}>{section.subtitleNote}</p>
          ) : null}
        </div>

        {upcomingTrips.length > 0 ? (
          <div className={styles.tripsBlock}>
            <div className={styles.grid}>
              {upcomingTrips.map((trip) => (
                <TripCard key={trip.slug || trip.title} trip={trip} />
              ))}
            </div>
          </div>
        ) : (
          <Link href="/trips" className={`nav-link fgrotesk-font ${styles.upcomingBtn}`}>
            {section.tabUpcoming}
          </Link>
        )}

        {previousTrips.length > 0 ? (
          <div className={styles.tripsBlock}>
            <h3 className={`${styles.tripsHeading} cooper-font`}>
              {section.tabPrevious}
            </h3>

            <div className={styles.grid}>
              {previousTrips.map((trip, index) => {
                const tripUrl = trip.href || WETRAVEL_PROFILE_URL;

                return (
                  <article className={styles.card} key={`${trip.title}-${index}`}>
                    <div className={styles.media}>
                      <img
                        src={trip.image}
                        alt={trip.imageAlt || trip.title}
                        className={styles.image}
                        loading="lazy"
                        decoding="async"
                      />
                      <div className={styles.mediaOverlay} aria-hidden="true" />
                      {(trip.dateFrom || trip.dateTo) && (
                        <span className={styles.dateBadge}>
                          {formatTripDates(trip.dateFrom, trip.dateTo)}
                        </span>
                      )}
                      {trip.price ? (
                        <span className={styles.priceBadge}>{trip.price}</span>
                      ) : null}
                    </div>

                    <div className={styles.body}>
                      <h3 className={`${styles.cardTitle} cooper-font`}>
                        {trip.title}
                      </h3>

                      {"subtitle" in trip && trip.subtitle ? (
                        <p className={styles.cardSubtitle}>{trip.subtitle}</p>
                      ) : null}

                      <p className={styles.location}>
                        <LocationIcon />
                        {trip.location}
                      </p>

                      {(trip.dateFrom || trip.dateTo) && (
                        <p className={styles.dates}>
                          <CalendarIcon />
                          {section.dateFromLabel} {trip.dateFrom}{" "}
                          {section.dateToLabel} {trip.dateTo}
                        </p>
                      )}

                      {trip.deposit ? (
                        <p className={styles.deposit}>
                          {section.depositLabel}: {trip.deposit}
                        </p>
                      ) : null}

                      <div className={styles.actions}>
                        <a
                          href={tripUrl}
                          className={`nav-link fgrotesk-font ${styles.primaryBtn}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {section.viewDetails}
                        </a>
                        <Link
                          href="/contact"
                          className={`nav-link fgrotesk-font ${styles.secondaryBtn}`}
                        >
                          {section.askQuestion}
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : null}

        <Link href="/trips" className={`nav-link fgrotesk-font ${styles.footerLink}`}>
          {section.viewAllTrips}
        </Link>
      </div>
    </section>
  );
}
