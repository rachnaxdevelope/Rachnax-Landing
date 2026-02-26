import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "RachnaX — Discover & Rank Innovative Projects",
    template: "%s | RachnaX",
  },
  description:
    "RachnaX is a global platform to discover, rank and showcase innovative projects worldwide.",

  metadataBase: new URL("https://rachnax.com"),

  openGraph: {
    title: "RachnaX",
    description: "Discover and rank innovative projects globally on RachnaX.",
    url: "https://rachnax.com",
    siteName: "RachnaX",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "RachnaX",
    description: "Discover and rank innovative projects globally on RachnaX.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
