import { jsonLdString } from '@/lib/sanitizeServer';
import { buildPersonAndBusinessGraph, SITE_URL } from '@/lib/seoSchema';
import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { SearchProvider } from "@/contexts/SearchContext";
import GlobalSearchModal from "@/components/GlobalSearchModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuickContact from "@/components/QuickContact";
import AppToaster from "@/components/AppToaster";
import Script from "next/script";
import SwipeBackNavigation from "@/components/SwipeBackNavigation";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import SiteIntroLoader from "@/components/SiteIntroLoader";
import { Inter, Playfair_Display, Crimson_Text, Montserrat } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const crimson = Crimson_Text({ weight: ["400", "600"], subsets: ["latin"], variable: "--font-crimson" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Psikolog Furkan Manav | Ankara Çankaya ve Online Psikolojik Destek",
    template: "%s | Psikolog Furkan Manav",
  },
  description:
    "Psikolog Furkan Manav ile Ankara Çankaya'da yüz yüze ve tüm Türkiye'ye online yetişkin bireysel psikolojik destek. Varoluşçu ve psikanalitik yaklaşım, 15 dakikalık ücretsiz ön görüşme.",
  keywords: [
    "psikolog",
    "ankara psikolog",
    "çankaya psikolog",
    "online psikolog",
    "psikolog ankara",
    "bireysel psikolojik destek",
    "psikoterapi",
    "varoluşçu psikoterapi",
    "psikanalitik yaklaşım",
    "psikolog furkan manav",
    "furkan manav",
    "online görüşme psikolog",
    "psikoloji yazıları",
  ],
  authors: [{ name: "Psikolog Furkan Manav" }],
  creator: "Psikolog Furkan Manav",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
  },
  openGraph: {
    title: "Psikolog Furkan Manav | Ankara Çankaya ve Online Psikolojik Destek",
    description:
      "Ankara Çankaya'da yüz yüze ve online yetişkin bireysel psikolojik destek. Varoluşçu ve psikanalitik yaklaşım, 15 dakikalık ücretsiz ön görüşme.",
    url: SITE_URL,
    type: "website",
    locale: "tr_TR",
    siteName: "Psikolog Furkan Manav",
    images: [
      {
        url: `${SITE_URL}/pskfurkanmanav.jpeg`,
        width: 1200,
        height: 630,
        alt: 'Psikolog Furkan Manav',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Psikolog Furkan Manav | Ankara Çankaya ve Online Psikolojik Destek",
    description:
      "Ankara Çankaya'da yüz yüze ve online yetişkin bireysel psikolojik destek. 15 dakikalık ücretsiz ön görüşme.",
    images: [`${SITE_URL}/pskfurkanmanav.jpeg`],
  },
  alternates: {
    canonical: SITE_URL,
  },
  verification: {
    google: 'google64eb6c07aa6ad607',
    other: {
      'google-adsense-account': 'ca-pub-7052967416613692',
    },
  },
  manifest: '/manifest.json',
};

const jsonLd = buildPersonAndBusinessGraph();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable} ${crimson.variable} ${montserrat.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="preload" as="image" href="/hero-bg.jpg" fetchPriority="high" />
        <link rel="preconnect" href="https://firestore.googleapis.com" />
        <link rel="dns-prefetch" href="https://firestore.googleapis.com" />
        <link rel="preconnect" href="https://img.youtube.com" />
        <link rel="dns-prefetch" href="https://img.youtube.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
        />
      </head>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-T1ZW5FQ031"
          strategy="afterInteractive"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18148915526"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}

            gtag('js', new Date());
            gtag('config', 'G-T1ZW5FQ031', {
              page_path: window.location.pathname,
              cookie_flags: 'SameSite=None;Secure'
            });
            gtag('config', 'AW-18148915526');
          `}
        </Script>
        <AuthProvider>
          <SearchProvider>
            <SiteIntroLoader />
            <AnalyticsTracker />
            <GlobalSearchModal />

            <AppToaster />
            <Navbar />
            <SwipeBackNavigation />
            <main>{children}</main>
            <Footer />
            <QuickContact />
          </SearchProvider>
        </AuthProvider>

      </body>
    </html>
  );
}
