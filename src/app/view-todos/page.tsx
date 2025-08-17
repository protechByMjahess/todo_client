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
            ]
          })
        }}
      />
      
      <ViewTodosClient />
    </>
  );
}
