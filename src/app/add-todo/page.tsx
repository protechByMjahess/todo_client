import { Metadata } from 'next';
import AddTodoClient from './AddTodoClient';

export const metadata: Metadata = {
  title: 'Add New Todo - TaskMaster | Create and Organize Your Tasks',
  description: 'Create new todos with our intuitive task management system. Set priorities, due dates, and descriptions to stay organized and boost your productivity with TaskMaster.',
  keywords: 'add todo, create task, task management, productivity, todo creation, task organization, priority setting',
  openGraph: {
    title: 'Add New Todo - TaskMaster',
    description: 'Create new todos with our intuitive task management system. Set priorities, due dates, and descriptions to stay organized.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Add New Todo - TaskMaster',
    description: 'Create new todos with our intuitive task management system. Set priorities, due dates, and descriptions.',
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
    canonical: '/add-todo',
  },
};

export default function AddTodoPage() {
  return (
    <>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Add New Todo",
            "description": "Create and organize new tasks with priority management and due date setting",
            "url": "/add-todo",
            "mainEntity": {
              "@type": "SoftwareApplication",
              "name": "TaskMaster Todo Creator",
              "description": "Interactive form for creating new todo tasks with validation and priority management",
              "applicationCategory": "ProductivityApplication",
              "operatingSystem": "Web Browser"
            },
            "potentialAction": [
              {
                "@type": "CreateAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "/add-todo"
                },
                "name": "Create New Todo",
                "description": "Add a new task with title, description, priority, and due date"
              }
            ]
          })
        }}
      />
      
      <AddTodoClient />
    </>
  );
}
