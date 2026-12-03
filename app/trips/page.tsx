import type { Metadata } from "next";
import { TripsListing } from "@/components/TripsListing/TripsListing";
import { ReadyAdventure } from "@/components/ReadyAdventure/ReadyAdventure";

export const metadata: Metadata = {
  title: "Upcoming Padel Trips in Spain",
  description:
    "Browse fixed-date Vibra Travel padel holidays in Sevilla, Barcelona, and Valencia. View trip details, then book and pay securely through WeTravel.",
  openGraph: {
    title: "Upcoming Padel Trips — Vibra Travel",
    description:
      "Fixed-date padel holidays in Spain. Explore each trip and book directly via WeTravel.",
  },
};

export default function TripsPage() {
  return (
    <>
      <TripsListing />
      <ReadyAdventure variant="orange" hideDescription />
    </>
  );
}
