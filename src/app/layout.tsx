import type { Metadata } from "next";
import { Bebas_Neue, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

/* Font System:
   - Body: Satoshi (modern geometric sans-serif)
   - Headings: Bebas Neue (industrial, condensed)
   - Numbers/Technical: JetBrains Mono
*/

// Body — Satoshi: modern geometric sans-serif
const satoshi = localFont({
    src: [
        {
            path: "./fonts/Satoshi-Regular.woff2",
            weight: "400",
            style: "normal",
        },
        {
            path: "./fonts/Satoshi-Medium.woff2",
            weight: "500",
            style: "normal",
        },
        {
            path: "./fonts/Satoshi-Bold.woff2",
            weight: "700",
            style: "normal",
        },
    ],
    variable: "--font-satoshi",
    display: "swap",
});

// Headings — Bebas Neue: geometric, bold, industrial
const bebasNeue = Bebas_Neue({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-bebas-neue",
    display: "swap"
});

// Numbers / technical — monospace
const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
    display: "swap"
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dbnhvac.com";

export const metadata: Metadata = {
    title: "DBN HVAC - NYC Mechanical Solutions",
    description: "Enterprise-grade HVAC solutions for New York City. Precision climate control for luxury residences and commercial facilities.",
    keywords: "HVAC, NYC, heating, cooling, air conditioning, commercial HVAC, residential HVAC, maintenance",
    icons: {
        icon: [
            { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
            { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        ],
        apple: '/apple-touch-icon.png',
    },
    openGraph: {
        title: "DBN HVAC - NYC Mechanical Solutions",
        description: "Enterprise-grade HVAC solutions for New York City. Precision climate control for luxury residences and commercial facilities.",
        url: siteUrl,
        siteName: "DBN HVAC",
        locale: "en_US",
        type: "website",
        images: [{ url: '/logo.png', width: 749, height: 711, alt: 'DBN HVAC Logo' }],
    },
    twitter: {
        card: "summary_large_image",
        title: "DBN HVAC - NYC Mechanical Solutions",
        description: "Enterprise-grade HVAC solutions for New York City.",
        images: ['/logo.png'],
    },
    robots: { index: true, follow: true },
};

const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${siteUrl}/#organization`,
    name: "DBN HVAC",
    alternateName: "Design By Nova HVAC",
    description: "Enterprise-grade HVAC solutions for New York City. Precision climate control for luxury residences and commercial facilities.",
    url: siteUrl,
    telephone: "+1-929-314-0949",
    email: "info@dbnhvac.com",
    image: `${siteUrl}/logo.png`,
    logo: `${siteUrl}/logo.png`,
    priceRange: "$$-$$$",
    address: {
        "@type": "PostalAddress",
        addressLocality: "New York",
        addressRegion: "NY",
        addressCountry: "US",
    },
    geo: {
        "@type": "GeoCoordinates",
        latitude: 40.7128,
        longitude: -74.0060,
    },
    areaServed: [
        { "@type": "City", name: "New York City" },
        { "@type": "Borough", name: "Manhattan" },
        { "@type": "Borough", name: "Brooklyn" },
        { "@type": "Borough", name: "Queens" },
        { "@type": "Borough", name: "Bronx" },
        { "@type": "Borough", name: "Staten Island" },
    ],
    openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
    },
    sameAs: [
        "https://www.facebook.com/dbnhvac",
        "https://www.instagram.com/dbnhvac",
        "https://www.linkedin.com/company/dbnhvac",
    ],
    aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "150",
        bestRating: "5",
        worstRating: "1",
    },
    hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "HVAC Services",
        itemListElement: [
            {
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: "Residential Cooling",
                    description: "Central AC, mini-splits, heat pumps installation and repair for NYC homes.",
                    url: `${siteUrl}/residential/cooling`,
                },
            },
            {
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: "Residential Heating",
                    description: "Furnace, boiler, and heat pump installation and repair for NYC homes.",
                    url: `${siteUrl}/residential/heating`,
                },
            },
            {
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: "Commercial HVAC",
                    description: "Enterprise-grade HVAC solutions for commercial and industrial facilities.",
                    url: `${siteUrl}/commercial`,
                },
            },
            {
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: "24/7 Emergency Service",
                    description: "Round-the-clock emergency HVAC repair service for NYC.",
                },
            },
        ],
    },
};

const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How often should I service my HVAC system?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "We recommend servicing your HVAC system at least twice a year – once before the cooling season and once before the heating season. Regular maintenance helps prevent breakdowns, extends equipment life, and maintains efficiency.",
            },
        },
        {
            "@type": "Question",
            name: "What size HVAC system do I need?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The right size depends on your home's square footage, insulation, windows, and local climate. An undersized system won't adequately heat or cool, while an oversized one will cycle too frequently. We perform a Manual J load calculation to determine the perfect size for your space.",
            },
        },
        {
            "@type": "Question",
            name: "How long does HVAC installation take?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A typical residential HVAC installation takes 1-3 days depending on the complexity of the system and any ductwork modifications needed. We'll provide a specific timeline during your consultation.",
            },
        },
        {
            "@type": "Question",
            name: "Do you offer financing?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes! We offer flexible financing options including 0% APR for qualified customers. We also help you identify available rebates and tax credits to maximize your savings.",
            },
        },
        {
            "@type": "Question",
            name: "What areas do you service?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "We provide HVAC services throughout all five boroughs of New York City: Manhattan, Brooklyn, Queens, the Bronx, and Staten Island.",
            },
        },
    ],
};

const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: "DBN HVAC",
    description: "Enterprise-grade HVAC solutions for New York City",
    publisher: { "@id": `${siteUrl}/#organization` },
    potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <head>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
            </head>
            <body className={`${satoshi.variable} ${bebasNeue.variable} ${jetbrainsMono.variable} font-sans`}>
                {/* Skip to main content link for accessibility */}
                <a
                    href="#main-content"
                    className="skip-link sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:px-6 focus:py-3 focus:bg-[#887D72] focus:text-white focus:rounded-lg focus:font-semibold focus:outline-none focus:ring-2 focus:ring-white"
                >
                    Skip to main content
                </a>
                {children}
            </body>
        </html>
    );
}
