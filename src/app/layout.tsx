import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Merriweather, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://raptimodernacademy.edu.np";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rapti Modern Academy | Ghorahi, Dang, Nepal",
    template: "%s | Rapti Modern Academy",
  },
  description:
    "Rapti Modern Academy offers quality +2 Science and +2 Management education in Ghorahi, Dang, Nepal. Your journey starts here.",
  openGraph: {
    title: "Rapti Modern Academy",
    description:
      "Quality higher secondary education in Science and Management at Ghorahi, Dang, Nepal. Your journey starts here.",
    url: SITE_URL,
    siteName: "Rapti Modern Academy",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rapti Modern Academy",
    description:
      "Quality higher secondary education in Science and Management at Ghorahi, Dang, Nepal.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${merriweather.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "School",
              name: "Rapti Modern Academy",
              alternateName: "RMA",
              slogan: "Your Journey Starts Here",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Ghorahi Sub-Metropolitan City-16, Sarra",
                addressLocality: "Ghorahi",
                addressRegion: "Dang",
                addressCountry: "Nepal",
              },
              email: "raptimodernacademy@gmail.com",
              telephone: "9857835990",
              url: SITE_URL,
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}