"use client";

import { LocalizedLink as Link } from "@/components/LocalizedLink/LocalizedLink";
import { WeTravelBookButton } from "@/components/WeTravelBookButton/WeTravelBookButton";
import { useLocale } from "@/components/LocaleProvider/LocaleProvider";
import type { UpcomingTrip } from "@/lib/i18n/upcomingTrips";
import { formatTripDateRange } from "@/lib/trips";
import { WETRAVEL_PROFILE_URL } from "@/lib/wetravel";
import styles from "./TripDetail.module.css";

function LocationIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1Zm13 8H4v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.5 9.5 17 19 7.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function pickImages(pool: string[], keywords: string[], limit = 2): string[] {
  const picked: string[] = [];
  for (const keyword of keywords) {
    for (const src of pool) {
      if (
        src.toLowerCase().includes(keyword) &&
        !picked.includes(src)
      ) {
        picked.push(src);
        if (picked.length >= limit) return picked;
      }
    }
  }
  return picked;
}

const FACT_TONES = [
  styles.factTone1,
  styles.factTone2,
  styles.factTone3,
  styles.factTone4,
];

const INCLUDE_TONES = [
  styles.includeTone1,
  styles.includeTone2,
  styles.includeTone3,
  styles.includeTone4,
];

function FactGrid({
  items,
}: {
  items: { label: string; value?: string }[];
}) {
  const visible = items.filter((item) => item.value?.trim());
  if (!visible.length) return null;

  return (
    <dl className={styles.factGrid}>
      {visible.map((item, index) => (
        <div
          className={`${styles.factCard} ${FACT_TONES[index % FACT_TONES.length]}`}
          key={item.label}
        >
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function IncludeGrid({
  items,
}: {
  items: { label: string; value?: string }[];
}) {
  const visible = items.filter((item) => item.value?.trim());
  if (!visible.length) return null;

  return (
    <ul className={styles.includeGrid}>
      {visible.map((item, index) => (
        <li
          className={`${styles.includeCard} ${INCLUDE_TONES[index % INCLUDE_TONES.length]}`}
          key={item.label}
        >
          <span className={styles.includeIcon} aria-hidden="true">
            <CheckIcon />
          </span>
          <div>
            <p className={styles.includeLabel}>{item.label}</p>
            <p className={styles.includeValue}>{item.value}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function BulletList({ items }: { items: string[] }) {
  const visible = items.filter((item) => item.trim());
  if (!visible.length) return null;
  return (
    <ul className={styles.list}>
      {visible.map((item) => (
        <li className={styles.listItem} key={item}>
          {item}
        </li>
      ))}
    </ul>
  );
}

function PhotoStrip({
  images,
  alt,
  className,
}: {
  images: string[];
  alt: string;
  className?: string;
}) {
  if (!images.length) return null;
  return (
    <div className={`${styles.photoStrip} ${className || ""}`}>
      {images.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={alt}
          className={`${styles.stripImage} ${index === 0 ? styles.stripImageLead : ""}`}
          loading="lazy"
        />
      ))}
    </div>
  );
}

type TripDetailProps = {
  slug: string;
};

export function TripDetail({ slug }: TripDetailProps) {
  const { messages } = useLocale();
  const page = messages.tripsPage;
  const trips = messages.upcomingTrips.trips as UpcomingTrip[];
  const trip = trips.find((item) => item.slug === slug);

  if (!trip) {
    return (
      <section className={styles.section}>
        <div className={styles.missing}>
          <p>{page.emptyUpcoming}</p>
          <Link href="/trips" className={styles.backLink}>
            ← {page.backToTrips}
          </Link>
        </div>
      </section>
    );
  }

  const d = trip.details;
  const bookUrl = trip.href || WETRAVEL_PROFILE_URL;
  const dateLabel =
    trip.dateFrom || trip.dateTo
      ? formatTripDateRange(trip.dateFrom, trip.dateTo)
      : "";
  const price = d?.overview?.pricePerPerson || trip.price;
  const gallery = d?.media?.gallery?.length
    ? d.media.gallery
    : [trip.image].filter(Boolean);
  const hotelImages = d?.accommodation?.images?.length
    ? d.accommodation.images
    : pickImages(gallery, ["hotel"], 4);

  const aboutImages = pickImages(
    gallery,
    ["plaza", "skyline", "mercado", "madrid", "carnival", "cadiz", "outdoor"],
    2
  );
  const padelImages = pickImages(
    gallery,
    ["coaching", "wellsport", "group", "outdoor", "iconico", "padel"],
    3
  );
  const foodImages = pickImages(
    gallery,
    ["tapas", "jamon", "lounge", "restaurant", "food"],
    1
  );
  const matchImages = pickImages(
    gallery,
    [
      "carnival",
      "cadiz",
      "hexagon-match",
      "hexagon-cup",
      "real-betis-arsenal-sevilla",
      "match",
    ],
    1
  );
  const itineraryImages = [
    padelImages[0] || gallery[1],
    foodImages[0] || gallery[2],
    matchImages[0] || trip.image,
    hotelImages[0] || gallery[3],
  ].filter(Boolean) as string[];

  const featuredInSections = new Set(
    [
      ...aboutImages,
      ...padelImages,
      ...itineraryImages,
      ...hotelImages,
      trip.image,
    ].filter(Boolean)
  );
  const galleryExtras = gallery.filter((src) => !featuredInSections.has(src));
  const galleryToShow = galleryExtras.length >= 3 ? galleryExtras : gallery;

  let sectionNo = 0;
  const nextSection = () => String(++sectionNo).padStart(2, "0");

  return (
    <article className={styles.section}>
      <div className={styles.hero}>
        <img
          src={trip.image}
          alt={trip.imageAlt || trip.title}
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} aria-hidden="true" />
        <div className={styles.heroContent}>
          <Link href="/trips" className={styles.backOnHero}>
            ← {page.backToTrips}
          </Link>
          {dateLabel ? <span className={styles.heroBadge}>{dateLabel}</span> : null}
          <h1 className={`${styles.heroTitle} cooper-font`}>{trip.title}</h1>
          <p className={styles.heroMeta}>
            <span className={styles.heroMetaItem}>
              <LocationIcon />
              {trip.location}
            </span>
            {dateLabel ? (
              <span className={styles.heroMetaItem}>
                <CalendarIcon />
                {dateLabel}
              </span>
            ) : null}
            {price ? <span className={styles.heroPrice}>{price}</span> : null}
          </p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.main}>
          <section className={`${styles.panel} ${styles.toneCoral}`}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow} aria-hidden="true">
                {nextSection()}
              </span>
              <h2 className={`${styles.sectionTitle} cooper-font`}>
                {page.sectionOverview}
              </h2>
            </div>
            <FactGrid
              items={[
                { label: page.labelDestination, value: trip.location },
                { label: page.labelDates, value: dateLabel },
                { label: page.labelDuration, value: d?.overview?.duration },
                { label: page.labelPricePerPerson, value: price },
                {
                  label: page.labelCurrency,
                  value:
                    d?.overview?.currency &&
                    !(price || "").includes(d.overview.currency)
                      ? d.overview.currency
                      : undefined,
                },
                { label: page.labelMaxGroup, value: d?.overview?.maxGroupSize },
              ]}
            />
          </section>

          {d?.about?.length ? (
            <section className={`${styles.panel} ${styles.toneSage}`}>
              <div className={styles.sectionHead}>
                <span className={styles.eyebrow} aria-hidden="true">
                  {nextSection()}
                </span>
                <h2 className={`${styles.sectionTitle} cooper-font`}>
                  {page.sectionAbout}
                </h2>
              </div>
              <div className={styles.aboutLayout}>
                <div className={styles.intro}>
                  {d.about.map((paragraph) => (
                    <p key={paragraph} className={styles.introText}>
                      {paragraph}
                    </p>
                  ))}
                </div>
                {aboutImages.length ? (
                  <div className={styles.aboutPhotos}>
                    {aboutImages.map((src, index) => (
                      <img
                        key={src}
                        src={src}
                        alt={trip.title}
                        className={`${styles.aboutImage} ${
                          index === 0 ? styles.aboutImageMain : styles.aboutImageSide
                        }`}
                        loading="lazy"
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            </section>
          ) : null}

          {d?.included ? (
            <section className={`${styles.panel} ${styles.toneSun}`}>
              <div className={styles.sectionHead}>
                <span className={styles.eyebrow} aria-hidden="true">
                  {nextSection()}
                </span>
                <h2 className={`${styles.sectionTitle} cooper-font`}>
                  {page.sectionIncluded}
                </h2>
              </div>
              {(foodImages[0] || padelImages[1]) && (
                <div className={styles.includedHero}>
                  <img
                    src={foodImages[0] || padelImages[1]}
                    alt={trip.title}
                    className={styles.includedHeroImage}
                    loading="lazy"
                  />
                  <div className={styles.includedHeroCopy}>
                    <p className={styles.includedHeroLabel}>{page.sectionIncluded}</p>
                    <p className={styles.includedHeroText}>
                      {d.included.meals || d.included.activities || d.included.padelCoaching}
                    </p>
                  </div>
                </div>
              )}
              <IncludeGrid
                items={[
                  { label: page.labelAccommodation, value: d.included.accommodation },
                  { label: page.labelPadelCoaching, value: d.included.padelCoaching },
                  { label: page.labelMatchPlay, value: d.included.matchPlay },
                  { label: page.labelEventTickets, value: d.included.eventTickets },
                  { label: page.labelMeals, value: d.included.meals },
                  { label: page.labelTransfers, value: d.included.transfers },
                  { label: page.labelActivities, value: d.included.activities },
                  { label: page.labelOther, value: d.included.other },
                ]}
              />

              {d.notIncluded ? (
                <div className={styles.softBlock}>
                  <h3 className={styles.subTitle}>{page.sectionNotIncluded}</h3>
                  <BulletList
                    items={[
                      d.notIncluded.flights,
                      d.notIncluded.travelInsurance,
                      d.notIncluded.mealsDrinks,
                      d.notIncluded.personalExpenses,
                      d.notIncluded.other,
                    ]}
                  />
                </div>
              ) : null}
            </section>
          ) : null}

          {d?.padel ? (
            <section className={`${styles.panel} ${styles.toneSky}`}>
              <div className={styles.sectionHead}>
                <span className={styles.eyebrow} aria-hidden="true">
                  {nextSection()}
                </span>
                <h2 className={`${styles.sectionTitle} cooper-font`}>
                  {page.sectionPadel}
                </h2>
              </div>
              <PhotoStrip images={padelImages} alt={page.sectionPadel} />
              <FactGrid
                items={[
                  { label: page.labelClub, value: d.padel.club },
                  { label: page.labelCoachingHours, value: d.padel.coachingHours },
                  { label: page.labelMatchHours, value: d.padel.matchPlayHours },
                  { label: page.labelTournament, value: d.padel.tournament },
                  { label: page.labelCoaches, value: d.padel.coaches },
                  { label: page.labelLevel, value: d.padel.level },
                  { label: page.labelAdditional, value: d.padel.additional },
                ]}
              />
            </section>
          ) : null}

          {d?.itinerary?.length ? (
            <section className={`${styles.panel} ${styles.toneBerry}`}>
              <div className={styles.sectionHead}>
                <span className={styles.eyebrow} aria-hidden="true">
                  {nextSection()}
                </span>
                <h2 className={`${styles.sectionTitle} cooper-font`}>
                  {page.sectionItinerary}
                </h2>
              </div>
              <div className={styles.timeline}>
                {d.itinerary.map((day, index) => (
                  <article
                    className={styles.timelineDay}
                    key={`${day.day}-${day.date}`}
                  >
                    <div className={styles.timelineRail} aria-hidden="true">
                      <span className={styles.timelineDot}>{index + 1}</span>
                    </div>
                    <div className={styles.timelineBody}>
                      <div className={styles.timelineCopy}>
                        <h3 className={styles.itineraryTitle}>
                          {day.day}
                          {day.date ? ` – ${day.date}` : ""}
                        </h3>
                        <ul className={styles.list}>
                          {day.description
                            .split("\n")
                            .map((line) => line.trim())
                            .filter(Boolean)
                            .map((line) => (
                              <li className={styles.listItem} key={line}>
                                {line}
                              </li>
                            ))}
                        </ul>
                      </div>
                      {itineraryImages[index] ? (
                        <img
                          src={itineraryImages[index]}
                          alt={`${day.day} ${trip.title}`}
                          className={styles.timelineImage}
                          loading="lazy"
                        />
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {d?.accommodation ? (
            <section className={`${styles.panel} ${styles.toneLagoon}`}>
              <div className={styles.sectionHead}>
                <span className={styles.eyebrow} aria-hidden="true">
                  {nextSection()}
                </span>
                <h2 className={`${styles.sectionTitle} cooper-font`}>
                  {page.sectionAccommodation}
                </h2>
              </div>
              {hotelImages[0] ? (
                <div className={styles.hotelFeature}>
                  <img
                    src={hotelImages[0]}
                    alt={d.accommodation.hotelName || trip.title}
                    className={styles.hotelFeatureImage}
                    loading="lazy"
                  />
                  <div className={styles.hotelFeatureCopy}>
                    <p className={styles.hotelFeatureName}>
                      {d.accommodation.hotelName}
                    </p>
                    {d.accommodation.description ? (
                      <p className={styles.introText}>{d.accommodation.description}</p>
                    ) : null}
                    {d.accommodation.website ? (
                      <a
                        href={d.accommodation.website}
                        className={styles.websiteLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {page.visitWebsite} →
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : (
                <>
                  {d.accommodation.description ? (
                    <p className={styles.introText}>{d.accommodation.description}</p>
                  ) : null}
                  {d.accommodation.website ? (
                    <a
                      href={d.accommodation.website}
                      className={styles.websiteLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {page.visitWebsite} →
                    </a>
                  ) : null}
                </>
              )}
              <FactGrid
                items={[
                  { label: page.labelHotelName, value: d.accommodation.hotelName },
                  { label: page.labelHotelType, value: d.accommodation.hotelType },
                  { label: page.labelHotelLocation, value: d.accommodation.location },
                  {
                    label: page.labelRoomArrangement,
                    value: d.accommodation.roomArrangement,
                  },
                  { label: page.labelBreakfast, value: d.accommodation.breakfast },
                ]}
              />
              {hotelImages.length > 1 ? (
                <div className={styles.imageGrid}>
                  {hotelImages.slice(1).map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt={d.accommodation.hotelName || trip.title}
                      className={styles.gridImage}
                      loading="lazy"
                    />
                  ))}
                </div>
              ) : null}
            </section>
          ) : null}

          {d?.booking ? (
            <section className={`${styles.panel} ${styles.toneCoral}`}>
              <div className={styles.sectionHead}>
                <span className={styles.eyebrow} aria-hidden="true">
                  {nextSection()}
                </span>
                <h2 className={`${styles.sectionTitle} cooper-font`}>
                  {page.sectionBooking}
                </h2>
              </div>
              <div className={styles.packageBlock}>
                <h3 className={styles.subTitle}>{page.labelStandardPackage}</h3>
                <FactGrid
                  items={[
                    {
                      label: page.labelPricePerPerson,
                      value: d.booking.standardPackage.pricePerPerson,
                    },
                    {
                      label: page.labelRoomArrangement,
                      value: d.booking.standardPackage.roomArrangement,
                    },
                    {
                      label: page.labelDeposit,
                      value: d.booking.standardPackage.deposit,
                    },
                    {
                      label: page.labelBalance,
                      value: d.booking.standardPackage.balancePayment,
                    },
                    {
                      label: page.labelBalanceDue,
                      value: d.booking.standardPackage.balanceDueDate,
                    },
                  ]}
                />
              </div>

              {d.booking.extras?.length ? (
                <div className={styles.extrasBlock}>
                  <h3 className={styles.subTitle}>{page.labelOptionalExtras}</h3>
                  <div className={styles.extras}>
                    {d.booking.extras.map((extra, index) => (
                      <article
                        className={`${styles.extraCard} ${INCLUDE_TONES[index % INCLUDE_TONES.length]}`}
                        key={extra.name}
                      >
                        <div className={styles.extraHeader}>
                          <h4 className={styles.extraTitle}>{extra.name}</h4>
                          {extra.price ? (
                            <span className={styles.extraPrice}>{extra.price}</span>
                          ) : null}
                        </div>
                        {extra.notes ? (
                          <p className={styles.extraNotes}>{extra.notes}</p>
                        ) : null}
                      </article>
                    ))}
                  </div>
                </div>
              ) : null}
            </section>
          ) : null}

          {d?.faqs?.length ? (
            <section className={`${styles.panel} ${styles.toneSage}`}>
              <div className={styles.sectionHead}>
                <span className={styles.eyebrow} aria-hidden="true">
                  {nextSection()}
                </span>
                <h2 className={`${styles.sectionTitle} cooper-font`}>
                  {page.sectionFaqs}
                </h2>
              </div>
              <div className={styles.faqs}>
                {d.faqs.map((faq) => (
                  <details className={styles.faqItem} key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          {galleryToShow.length > 0 ? (
            <section className={`${styles.panel} ${styles.toneSky}`}>
              <div className={styles.sectionHead}>
                <span className={styles.eyebrow} aria-hidden="true">
                  {nextSection()}
                </span>
                <h2 className={`${styles.sectionTitle} cooper-font`}>
                  {page.sectionMedia}
                </h2>
              </div>
              <div className={styles.imageGrid}>
                {galleryToShow.map((src, index) => (
                  <img
                    key={src}
                    src={src}
                    alt={trip.title}
                    className={`${styles.gridImage} ${
                      index % 5 === 0 ? styles.gridImageWide : ""
                    }`}
                    loading="lazy"
                  />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className={styles.sidebar}>
          <div className={styles.bookingCard}>
            <img
              src={trip.image}
              alt=""
              className={styles.bookingThumb}
              aria-hidden="true"
            />
            <p className={styles.bookingEyebrow}>{page.paySecurely}</p>
            <h2 className={`${styles.bookingTitle} cooper-font`}>{trip.title}</h2>
            <div className={styles.bookingMeta}>
              {dateLabel ? <p className={styles.bookingDates}>{dateLabel}</p> : null}
              {d?.overview?.duration ? (
                <p className={styles.bookingDates}>{d.overview.duration}</p>
              ) : null}
            </div>
            {price ? <p className={styles.bookingPrice}>{price}</p> : null}
            <p className={styles.paymentNote}>{page.paymentNote}</p>

            <div className={styles.bookingActions}>
              <WeTravelBookButton
                href={bookUrl}
                label={page.bookNow}
                uuid={trip.wetravelUuid}
                uid={trip.wetravelUid}
              />
              <Link href="/contact" className={styles.contactBtn}>
                {page.contact}
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
