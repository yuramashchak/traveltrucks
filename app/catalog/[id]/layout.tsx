import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Camper Details | TravelTrucks",
  description:
    "Explore camper specifications, photos, reviews and booking options.",
};

export default function CamperLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}