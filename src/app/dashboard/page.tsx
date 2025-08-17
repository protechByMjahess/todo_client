import { Metadata } from 'next';
import DashboardClient from './DashboardClient';

export const metadata: Metadata = {
  title: 'Dashboard - TaskMaster | Your Productivity Command Center',
  description: 'Welcome to your TaskMaster dashboard. Manage tasks, track progress, and boost productivity with our intuitive todo management system. Create, organize, and prioritize your tasks efficiently.',
  keywords: 'dashboard, task management, productivity, todo list, task tracking, project management, productivity tools',
  openGraph: {
    title: 'Dashboard - TaskMaster',
    description: 'Welcome to your TaskMaster dashboard. Manage tasks, track progress, and boost productivity with our intuitive todo management system.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dashboard - TaskMaster',
    description: 'Welcome to your TaskMaster dashboard. Manage tasks, track progress, and boost productivity.',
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
  alternates: {
    canonical: '/dashboard',
  },
};

export default function DashboardPage() {
  return (
    <>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "TaskMaster Dashboard",
            "description": "Productivity dashboard for managing tasks and tracking progress",
            "url": "/dashboard",
            "mainEntity": {
              "@type": "SoftwareApplication",
              "name": "TaskMaster",
              "description": "Todo management and productivity application",
              "applicationCategory": "ProductivityApplication",
              "operatingSystem": "Web Browser",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              }
            },
            "potentialAction": [
              {
                "@type": "CreateAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "/add-todo"
                },
                "name": "Create New Task"
              },
              {
                "@type": "ViewAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "/view-todos"
                },
                "name": "View All Tasks"
              }
            ]
          })
        }}
      />
      
      <DashboardClient />
    </>
  );
}
