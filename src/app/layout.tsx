import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: `Water Damage Restoration Boise, ID | ${siteConfig.brand.name}`,
  description: `Need water damage restoration in Boise, ID? Get matched with vetted local specialists for water removal, burst pipe repair & direct insurance docs.`,
  keywords: [
    "water damage restoration boise",
    "water damage boise",
    "water damage restoration boise id",
    "water damage repair boise",
    "water damage restoration company boise id",
    "flood damage restoration boise id",
    "water mitigation boise",
    "meridian restoration",
  ],
  metadataBase: new URL(`https://${siteConfig.brand.domain}`),
  alternates: {
    canonical: `https://${siteConfig.brand.domain}/`,
  },
  openGraph: {
    title: `Water Damage Restoration Boise, ID | ${siteConfig.brand.name}`,
    description: `Fast local matching for Boise water damage repair, water removal, and structural drying.`,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        {children}
      </body>
    </html>
  );
}
