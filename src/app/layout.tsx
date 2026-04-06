import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://editara.co";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#000000" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Editara - Instant Event Reels & Content Creation | India's Fastest Content Service",
    template: "%s | Editara",
  },
  description: "Editara is India's first and fastest event content service. Get professional reels for weddings, corporate events, parties & brands delivered instantly - before your event ends. Starting at ₹1,999.",
  keywords: [
    "Editara",
    "instant reels",
    "wedding reels",
    "event content creation",
    "instant video delivery",
    "corporate event coverage",
    "wedding videography Hyderabad",
    "event videographer India",
    "Instagram reels",
    "real-time content",
    "same-day video editing",
    "wedding cinematography",
    "event photography Hyderabad",
    "brand content creation",
    "social media content India",
    "reel creator Hyderabad",
    "D2C brand content",
    "influencer content India",
    "party video coverage",
    "corporate video production"
  ],
  authors: [{ name: "Editara Team", url: siteUrl }],
  creator: "Editara",
  publisher: "Editara",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/favicon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Editara",
    title: "Editara - Instant Event Reels & Content Creation | India's Fastest",
    description: "India's first and fastest event content service. Get professional reels for weddings, corporate events & brands delivered instantly. Starting at ₹1,999.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Editara - Instant Event Reels & Content Creation",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@editara_co",
    creator: "@editara_co",
    title: "Editara - Instant Event Reels & Content Creation",
    description: "India's first and fastest event content service. Professional reels delivered instantly for weddings, events & brands. Starting at ₹1,999.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  category: "Media Production",
};

// JSON-LD Structured Data
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Editara",
      alternateName: "Editara.co",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/flashlogo.png`,
        width: 500,
        height: 150,
      },
      description: "India's first and fastest event content service. Professional reels for weddings, corporate events & brands delivered instantly.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        addressCountry: "IN",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-6303128505",
          contactType: "customer service",
          availableLanguage: ["English", "Hindi", "Telugu"],
          areaServed: "IN",
        },
      ],
      sameAs: [
        "https://www.instagram.com/editara.in?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
        "https://wa.me/916303128505",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Editara",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#service`,
      name: "Instant Event Content Creation",
      description: "Professional reel creation and video content for weddings, corporate events, parties, and brands with instant same-day delivery.",
      provider: {
        "@id": `${siteUrl}/#organization`,
      },
      serviceType: "Video Production",
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Content Creation Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Wedding Content Creation",
              description: "Cinematic reels for weddings, mehendi, sangeet, haldi and all wedding ceremonies.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Corporate Event Coverage",
              description: "Professional content for conferences, product launches, brand activations.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Social Event Content",
              description: "Instant reels for parties, celebrations, festivals and social gatherings.",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How fast is instant delivery?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We deliver polished reels within 30 minutes to 1 hour of your event—often before the last guest leaves. No waiting, no chasing.",
          },
        },
        {
          "@type": "Question",
          name: "What events do you cover?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Weddings, birthdays, corporate launches, influencer shoots, store openings—if it's worth remembering, we'll capture it cinematically.",
          },
        },
        {
          "@type": "Question",
          name: "Do I own the raw footage?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, 100%. You receive both the finished reels and all original raw files. Complete ownership, no gatekeeping.",
          },
        },
        {
          "@type": "Question",
          name: "What is the starting price?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our Hourly Plan starts at ₹1,999 for 1 hour of cinematic capture with 1 professionally edited reel delivered instantly.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Poly:ital@0;1&display=swap" 
          rel="stylesheet" 
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
