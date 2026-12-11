import type { Metadata } from "next";
import { TripDetail } from "@/components/TripDetail/TripDetail";
import { ReadyAdventure } from "@/components/ReadyAdventure/ReadyAdventure";
import { getAllTripSlugs, getTripBySlug } from "@/lib/trips";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = true;

export function generateStaticParams() {
  return getAllTripSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const trip = getTripBySlug(slug);

  if (!trip) {
    return { title: "Trip not found" };
  }

  return {
    title: trip.title,
    description:
      trip.intro?.[0] ||
      `${trip.title} in ${trip.location}. Book your padel holiday with Vibra Travel.`,
    openGraph: {
      title: `${trip.title} — Vibra Travel`,
      description: trip.intro?.[0],
      images: trip.image ? [{ url: trip.image }] : undefined,
    },
  };
}

export default async function TripPage({ params }: PageProps) {
  const { slug } = await params;

  return (
    <>
      <TripDetail slug={slug} />
      <ReadyAdventure variant="orange" hideDescription />
    </>
  );
}
