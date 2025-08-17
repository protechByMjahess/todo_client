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
            ],
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "/"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Dashboard",
                  "item": "/dashboard"
                }
              ]
            },
            "isPartOf": {
              "@type": "WebSite",
              "name": "TaskMaster",
              "url": "/"
            },
            "about": {
              "@type": "Thing",
              "name": "Task Management Dashboard",
              "description": "Central hub for managing productivity tasks and projects"
            },
            "audience": {
              "@type": "Audience",
              "audienceType": "Productivity professionals, project managers, and individuals seeking better task organization"
            }
          })
        }}
      />

      {/* Additional Dashboard-specific Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Dashboard Features",
            "description": "Key features available in the TaskMaster dashboard",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "item": {
                  "@type": "SoftwareApplication",
                  "name": "Task Creation",
                  "description": "Create new tasks with priority and due date management"
                }
              },
              {
                "@type": "ListItem",
                "position": 2,
                "item": {
                  "@type": "SoftwareApplication",
                  "name": "Task Organization",
                  "description": "Organize tasks by category, priority, and status"
                }
              },
              {
                "@type": "ListItem",
                "position": 3,
                "item": {
                  "@type": "SoftwareApplication",
                  "name": "Progress Tracking",
                  "description": "Monitor task completion and productivity metrics"
                }
              },
              {
                "@type": "ListItem",
                "position": 4,
                "item": {
                  "@type": "SoftwareApplication",
                  "name": "Team Collaboration",
                  "description": "Share tasks and collaborate with team members"
                }
              }
            ]
          })
        }}
      />
      
      <DashboardClient />
    </>
  );
}
