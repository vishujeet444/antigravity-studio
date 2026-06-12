import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Antigravity Studio — Premium Digital Agency",
  description: "We craft premium digital experiences — brand identity, web design, product design, and growth strategy for ambitious companies.",
  keywords: ["digital agency", "web design", "brand identity", "product design", "premium agency"],
  authors: [{ name: "Antigravity Studio" }],
  openGraph: {
    title: "Antigravity Studio — Premium Digital Agency",
    description: "Strategy, design, and engineering for companies that refuse to blend in.",
    siteName: "Antigravity Studio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Antigravity Studio",
    description: "Premium digital experiences for ambitious brands.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#050505" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Antigravity Studio",
              description: "Premium digital agency specializing in brand identity, web design, and growth strategy.",
              url: "https://antigravity.studio",
              email: "hello@antigravity.studio",
              telephone: "+15551234567",
              address: {
                "@type": "PostalAddress",
                addressLocality: "New York",
                addressRegion: "NY",
                addressCountry: "US",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "87",
              },
            }),
          }}
        />
      </head>
      <body>
        {/* Noise texture overlay */}
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
