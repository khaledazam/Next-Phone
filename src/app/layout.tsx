import type { Metadata } from "next";
import { Inter, Outfit, Cairo } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

// Premium modern body and heading typography for English
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

// Premium modern Arabic typography
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cyan Mobile | Luxury Tech & Premium Device Booking Store",
  description:
    "Discover the smartest place to secure your next smartphone. Certified original devices, 0% installment requests, interactive trade-in services, and live AI assistant support at our premium branches.",
  keywords: [
    "premium mobile store",
    "buy iPhone Egypt",
    "Samsung Galaxy S24 Ultra",
    "Nothing Phone installment",
    "0% installment mobile",
    "smart phone booking",
    "CRM mobile lead",
  ],
  authors: [{ name: "Cyan Mobile CRM" }],
  openGraph: {
    title: "Cyan Mobile | Luxury Tech & Premium Device Booking Store",
    description:
      "Certified original devices, 0% installment plans, and premium tech support. Secure your phone online and pick up at our Cairo, Giza, or Alexandria branches.",
    url: "https://cyan-mobile.com",
    siteName: "Cyan Mobile",
    images: [
      {
        url: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Cyan Mobile Luxury Store Showcase",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyan Mobile | Premium Device Booking",
    description: "Certified original devices, 0% installment plans, and custom AI support.",
    images: ["https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1200&auto=format&fit=crop"],
  },
  metadataBase: new URL("https://cyan-mobile.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${cairo.variable} h-full dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300 font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
