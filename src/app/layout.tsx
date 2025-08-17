import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/store/provider";
import TokenValidator from "@/components/auth/TokenValidator";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TaskMaster - Transform Your Productivity",
  description: "Join millions who've transformed their task management with intelligent organization, seamless collaboration, and powerful insights that help you achieve more every day.",
  keywords: ["task management", "productivity", "todo app", "project management", "time management", "organization tools", "productivity app", "task organizer", "project planner", "time tracker"],
  authors: [{ name: "TaskMaster Team" }],
  creator: "TaskMaster",
  publisher: "TaskMaster",
  category: "Productivity",
  classification: "Business Application",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en-US',
      'en-GB': '/en-GB',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'TaskMaster - Transform Your Productivity',
    description: 'Join millions who\'ve transformed their task management with intelligent organization, seamless collaboration, and powerful insights that help you achieve more every day.',
    siteName: 'TaskMaster',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'TaskMaster - Productivity Task Management App',
        type: 'image/png',
      },
      {
        url: '/og-image-square.png',
        width: 600,
        height: 600,
        alt: 'TaskMaster App Icon',
        type: 'image/png',
      },
    ],
    countryName: 'United States',
    emails: ['support@taskmaster.com'],
    phoneNumbers: ['+1-800-TASK-MASTER'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TaskMaster - Transform Your Productivity',
    description: 'Join millions who\'ve transformed their task management with intelligent organization, seamless collaboration, and powerful insights that help you achieve more every day.',
    images: ['/og-image.png'],
    creator: '@taskmaster',
    site: '@taskmaster',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
  other: {
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'TaskMaster',
    'application-name': 'TaskMaster',
    'msapplication-TileColor': '#3B82F6',
    'msapplication-config': '/browserconfig.xml',
    'mobile-web-app-capable': 'yes',
    'theme-color': '#3B82F6',
    'color-scheme': 'light dark',
    'supported-color-schemes': 'light dark',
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
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="TaskMaster" />
        <meta name="application-name" content="TaskMaster" />
        <meta name="msapplication-TileColor" content="#3B82F6" />
        <meta name="msapplication-TileImage" content="/mstile-144x144.png" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="theme-color" content="#3B82F6" />
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        
        <link rel="icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/apple-touch-icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="144x144" href="/apple-touch-icon-144x144.png" />
        <link rel="apple-touch-icon" sizes="120x120" href="/apple-touch-icon-120x120.png" />
        <link rel="apple-touch-icon" sizes="114x114" href="/apple-touch-icon-114x114.png" />
        <link rel="apple-touch-icon" sizes="76x76" href="/apple-touch-icon-76x76.png" />
        <link rel="apple-touch-icon" sizes="72x72" href="/apple-touch-icon-72x72.png" />
        <link rel="apple-touch-icon" sizes="60x60" href="/apple-touch-icon-60x60.png" />
        <link rel="apple-touch-icon" sizes="57x57" href="/apple-touch-icon-57x57.png" />
        
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#3B82F6" />
        <link rel="shortcut icon" href="/favicon.ico" />
        
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        <meta name="twitter:site" content="@taskmaster" />
        <meta name="twitter:creator" content="@taskmaster" />
        <meta name="twitter:app:country" content="US" />
        <meta name="twitter:app:name:iphone" content="TaskMaster" />
        <meta name="twitter:app:name:ipad" content="TaskMaster" />
        <meta name="twitter:app:name:googleplay" content="TaskMaster" />
        
        <meta property="og:site_name" content="TaskMaster" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="TaskMaster - Transform Your Productivity" />
        <meta property="og:description" content="Join millions who've transformed their task management with intelligent organization, seamless collaboration, and powerful insights that help you achieve more every day." />
        <meta property="og:url" content="/" />
        <meta property="og:image" content="/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:alt" content="TaskMaster - Productivity Task Management App" />
        
        <meta name="author" content="TaskMaster Team" />
        <meta name="copyright" content="TaskMaster" />
        <meta name="coverage" content="Worldwide" />
        <meta name="distribution" content="Global" />
        <meta name="rating" content="General" />
        <meta name="revisit-after" content="1 days" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        
        <link rel="canonical" href="/" />
        <link rel="alternate" hrefLang="en-US" href="/en-US" />
        <link rel="alternate" hrefLang="en-GB" href="/en-GB" />
        <link rel="alternate" hrefLang="x-default" href="/" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <TokenValidator>
            {children}
          </TokenValidator>
        </Providers>
      </body>
    </html>
  );
}
