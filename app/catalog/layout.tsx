import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Camper Catalog | TravelTrucks",
  description:
    "Explore available campers and find the perfect one for your next adventure.",
};

export default function CatalogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
