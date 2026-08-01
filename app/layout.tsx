import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rajankit123.github.io/man-craft"),
  title: "D2 MEN'S SALON | Luxury Men’s Barber Shop",
  description:
    "D2 MEN'S SALON is a luxury men’s barber shop offering premium haircuts, beard care, grooming, and bespoke appointments in a refined, cinematic experience.",
  openGraph: {
    title: "D2 MEN'S SALON | Luxury Men’s Barber Shop",
    description:
      "Crafting confidence, one cut at a time. Discover precision barbering, luxury grooming, and bespoke memberships.",
    type: "website",
    url: "https://rajankit123.github.io/man-craft",
  },
  twitter: {
    card: "summary_large_image",
    title: "D2 MEN'S SALON | Luxury Men’s Barber Shop",
    description:
      "Crafting confidence, one cut at a time. Discover precision barbering, luxury grooming, and bespoke memberships.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} h-full`}>
      <body className="min-h-full bg-[#0D0D0D] text-white antialiased">{children}</body>
    </html>
  );
}
