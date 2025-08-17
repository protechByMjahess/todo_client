import type { Metadata } from 'next';
import LoginForm from '@/components/auth/LoginForm';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Sign In - TaskMaster | Secure Login to Your Productivity Dashboard',
  description: 'Sign in to TaskMaster and access your personalized productivity dashboard. Secure login with 256-bit SSL encryption, GDPR compliance, and seamless task management.',
  keywords: ['login', 'sign in', 'task management login', 'productivity app login', 'secure login'],
  alternates: {
    canonical: '/login',
  },
  openGraph: {
    title: 'Sign In - TaskMaster | Secure Login to Your Productivity Dashboard',
    description: 'Sign in to TaskMaster and access your personalized productivity dashboard. Secure login with 256-bit SSL encryption, GDPR compliance, and seamless task management.',
    url: '/login',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'TaskMaster Login - Secure Access to Your Productivity Dashboard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sign In - TaskMaster | Secure Login to Your Productivity Dashboard',
    description: 'Sign in to TaskMaster and access your personalized productivity dashboard. Secure login with 256-bit SSL encryption, GDPR compliance, and seamless task management.',
    images: ['/og-image.png'],
  },
  robots: {
    index: false, // Login pages typically shouldn't be indexed
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <>
      {/* Structured Data for Login Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "TaskMaster Login",
            "description": "Secure login page for TaskMaster productivity application",
            "url": "https://taskmaster.com/login",
            "mainEntity": {
              "@type": "WebApplication",
              "name": "TaskMaster",
              "description": "Productivity task management application",
              "applicationCategory": "ProductivityApplication",
              "operatingSystem": "Web Browser",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              }
            },
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://taskmaster.com"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Login",
                  "item": "https://taskmaster.com/login"
                }
              ]
            },
            "isPartOf": {
              "@type": "WebSite",
              "name": "TaskMaster",
              "url": "https://taskmaster.com"
            },
            "about": {
              "@type": "Thing",
              "name": "User Authentication",
              "description": "Secure login interface for existing TaskMaster users"
            },
            "audience": {
              "@type": "Audience",
              "audienceType": "Existing users seeking to access their TaskMaster accounts"
            }
          })
        }}
      />

      {/* Additional Login Form Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Form",
            "name": "User Login Form",
            "description": "Secure authentication form for existing TaskMaster users",
            "url": "https://taskmaster.com/login",
            "mainEntity": {
              "@type": "WebApplication",
              "name": "TaskMaster",
              "description": "Productivity task management application"
            },
            "formElement": [
              {
                "@type": "FormElement",
                "name": "Email Address",
                "inputType": "email",
                "required": true,
                "description": "Enter your registered email address"
              },
              {
                "@type": "FormElement",
                "name": "Password",
                "inputType": "password",
                "required": true,
                "description": "Enter your account password"
              }
            ],
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD",
              "description": "Free access to existing user accounts"
            }
          })
        }}
      />

      {/* Organization Information for Login Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "TaskMaster",
            "description": "Leading productivity and task management platform",
            "url": "https://taskmaster.com",
            "logo": "https://taskmaster.com/logo.png",
            "foundingDate": "2024",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+1-800-TASK-MASTER",
              "contactType": "customer service",
              "email": "support@taskmaster.com",
              "availableLanguage": "English"
            },
            "sameAs": [
              "https://twitter.com/taskmaster",
              "https://facebook.com/taskmaster",
              "https://linkedin.com/company/taskmaster"
            ],
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "TaskMaster Plans",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Free Plan",
                    "description": "Basic task management features"
                  },
                  "price": "0",
                  "priceCurrency": "USD"
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Pro Plan",
                    "description": "Advanced features and team collaboration"
                  },
                  "price": "9.99",
                  "priceCurrency": "USD"
                }
              ]
            }
          })
        }}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-gray-900">TaskMaster</h1>
              </div>
              <div className="flex items-center space-x-4">
                <a
                  href="/signup"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors duration-200"
                >
                  Need an account?
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Welcome Back to
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}TaskMaster
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Sign in to continue your productivity journey with intelligent task organization, 
              seamless collaboration, and powerful insights that help you achieve more every day.
            </p>
          </div>

          {/* Login Form */}
          <div className="max-w-md mx-auto">
            <Suspense fallback={
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-600">Loading login form...</p>
              </div>
            }>
              <LoginForm onSwitchToSignup={() => window.location.href = '/signup'} />
            </Suspense>
          </div>

          {/* Trust Indicators */}
          <div className="mt-20 text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-8">Why Choose TaskMaster?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Secure & Private</h4>
                <p className="text-gray-600">256-bit SSL encryption and GDPR compliance ensure your data stays safe and private.</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Lightning Fast</h4>
                <p className="text-gray-600">Built for speed with instant updates, real-time sync, and seamless performance.</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Smart Organization</h4>
                <p className="text-gray-600">Intelligent categorization and priority management to keep your tasks organized.</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
