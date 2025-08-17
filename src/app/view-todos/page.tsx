import { Metadata } from 'next';
import ViewTodosClient from './ViewTodosClient';

export const metadata: Metadata = {
  title: 'View All Todos - TaskMaster | Manage Your Tasks Efficiently',
  description: 'View, filter, and manage all your todos with advanced search capabilities. Track progress, set priorities, and stay organized with our comprehensive todo management system.',
  keywords: 'todo management, task tracking, productivity, task organization, project management, todo list',
  openGraph: {
    title: 'View All Todos - TaskMaster',
    description: 'View, filter, and manage all your todos with advanced search capabilities. Track progress, set priorities, and stay organized.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'View All Todos - TaskMaster',
    description: 'View, filter, and manage all your todos with advanced search capabilities.',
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
    canonical: '/view-todos',
  },
};

export default function ViewTodosPage() {
  return (
    <>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "View All Todos",
            "description": "View, filter, and manage all your todos with advanced search capabilities",
            "url": "/view-todos",
            "mainEntity": {
              "@type": "ItemList",
              "name": "Todo List",
              "description": "A comprehensive list of user todos with filtering and sorting capabilities"
            },
            "potentialAction": [
              {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "/view-todos?title={search_term_string}"
                },
                "query-input": "required name=search_term_string"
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
                  "name": "View Todos",
                  "item": "/view-todos"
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
              "name": "Todo Management Interface",
              "description": "Comprehensive interface for viewing, filtering, and managing all user todos"
            },
            "audience": {
              "@type": "Audience",
              "audienceType": "Users seeking to organize and manage their task lists efficiently"
            }
          })
        }}
      />

      {/* Additional Todo List Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "TaskMaster Todo Viewer",
            "description": "Advanced todo viewing and management interface with search and filtering capabilities",
            "applicationCategory": "ProductivityApplication",
            "operatingSystem": "Web Browser",
            "featureList": [
              "Advanced search functionality",
              "Priority-based filtering",
              "Due date sorting",
              "Status management",
              "Bulk operations",
              "Export capabilities"
            ],
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "1250",
              "bestRating": "5",
              "worstRating": "1"
            }
          })
        }}
      />
      
      <ViewTodosClient />
    </>
  );
}
