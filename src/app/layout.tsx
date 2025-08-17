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
  keywords: ["task management", "productivity", "todo app", "project management", "time management", "organization tools"],
  authors: [{ name: "TaskMaster Team" }],
  creator: "TaskMaster",
  publisher: "TaskMaster",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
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
      },
    ],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#3B82F6" />
        <meta name="msapplication-TileColor" content="#3B82F6" />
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
