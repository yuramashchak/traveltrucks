import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header/Header";
import Providers from "./Providers";
import { Suspense } from "react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
export const metadata: Metadata = {
  title: "TravelTrucks | Camper Rental",
  description: "Find and rent your perfect camper for your next adventure.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Providers>
          <Suspense fallback={null}>
            <Header />
          </Suspense>

          {children}
        </Providers>
      </body>
    </html>
  );
}
