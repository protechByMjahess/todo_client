'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import SignupForm from '@/components/auth/SignupForm';
import LoginForm from '@/components/auth/LoginForm';
import { useAppSelector } from '@/store/hooks';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
  const [isLoginMode, setIsLoginMode] = useState(false);

  useEffect(() => {
    // If authenticated, redirect to dashboard
    if (isAuthenticated && !isLoading) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render auth forms if user is already authenticated
  if (isAuthenticated) {
    return null; // Will redirect
  }

  return (
    <>
      {/* Structured Data for Landing Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "TaskMaster",
            "description": "Transform your productivity with intelligent task management, seamless collaboration, and powerful insights",
            "url": "https://taskmaster.com",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://taskmaster.com/search?q={search_term_string}",
              "query-input": "required name=search_term_string"
            },
            "publisher": {
              "@type": "Organization",
              "name": "TaskMaster",
              "logo": {
                "@type": "ImageObject",
                "url": "https://taskmaster.com/logo.png"
              },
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
              ]
            },
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD",
              "description": "Free task management application with premium features"
            },
            "applicationCategory": "ProductivityApplication",
            "operatingSystem": "Web Browser",
            "browserRequirements": "Requires JavaScript. Requires HTML5.",
            "softwareVersion": "2.0.0",
            "releaseNotes": "Enhanced productivity features and improved user experience",
            "downloadUrl": "https://taskmaster.com/download",
            "installUrl": "https://taskmaster.com/install",
            "updateUrl": "https://taskmaster.com/update",
            "softwareHelp": "https://taskmaster.com/help",
            "supportUrl": "https://taskmaster.com/support",
            "termsOfService": "https://taskmaster.com/terms",
            "privacyPolicy": "https://taskmaster.com/privacy"
          })
        }}
      />

      {/* Additional Structured Data for Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "TaskMaster",
            "alternateName": "TaskMaster Pro",
            "description": "Leading productivity and task management platform",
            "url": "https://taskmaster.com",
            "logo": "https://taskmaster.com/logo.png",
            "foundingDate": "2024",
            "foundingLocation": {
              "@type": "Place",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "US",
                "addressLocality": "San Francisco",
                "addressRegion": "CA"
              }
            },
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "telephone": "+1-800-TASK-MASTER",
                "contactType": "customer service",
                "email": "support@taskmaster.com",
                "availableLanguage": "English",
                "hoursAvailable": {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "09:00",
                  "closes": "18:00"
                }
              },
              {
                "@type": "ContactPoint",
                "telephone": "+1-800-TASK-SALES",
                "contactType": "sales",
                "email": "sales@taskmaster.com",
                "availableLanguage": "English"
              }
            ],
            "sameAs": [
              "https://twitter.com/taskmaster",
              "https://facebook.com/taskmaster",
              "https://linkedin.com/company/taskmaster",
              "https://instagram.com/taskmaster",
              "https://youtube.com/taskmaster"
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

      {/* FAQ Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What is TaskMaster?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "TaskMaster is a powerful productivity application that helps you organize tasks, manage projects, and boost your productivity with intelligent features and seamless collaboration."
                }
              },
              {
                "@type": "Question",
                "name": "Is TaskMaster free to use?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, TaskMaster offers a free plan with basic features. We also have premium plans with advanced functionality for power users and teams."
                }
              },
              {
                "@type": "Question",
                "name": "Can I use TaskMaster on mobile devices?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Absolutely! TaskMaster is fully responsive and works seamlessly on all devices including smartphones, tablets, and desktop computers."
                }
              }
            ]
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
              <nav className="flex items-center space-x-4">
                <a
                  href="/signup"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors duration-200"
                >
                  Sign Up
                </a>
                <a
                  href="/login"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors duration-200"
                >
                  Sign In
                </a>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <section className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
            >
              Transform Your
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}Productivity
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              Join millions who've transformed their task management with intelligent organization, 
              seamless collaboration, and powerful insights that help you achieve more every day.
            </motion.p>
          </section>

          {/* Auth Forms */}
          <section className="max-w-md mx-auto">
            <AnimatePresence mode="wait">
              {isLoginMode ? (
                <motion.div
                  key="login"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <LoginForm onSwitchToSignup={() => setIsLoginMode(false)} />
                  <div className="mt-6 text-center">
                    <button
                      onClick={() => setIsLoginMode(false)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors duration-200"
                    >
                      Don't have an account? Sign up
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="signup"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.3 }}
                >
                  <SignupForm onSwitchToLogin={() => setIsLoginMode(true)} />
                  <div className="mt-6 text-center">
                    <button
                      onClick={() => setIsLoginMode(true)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors duration-200"
                    >
                      Already have an account? Log in
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Features */}
          <section className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Smart Organization</h2>
              <p className="text-gray-600">Intelligent categorization and priority management to keep your tasks organized and focused.</p>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Lightning Fast</h2>
              <p className="text-gray-600">Built for speed with instant updates, real-time sync, and seamless performance across all devices.</p>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Secure & Reliable</h2>
              <p className="text-gray-600">Enterprise-grade security with end-to-end encryption and 99.9% uptime guarantee.</p>
            </motion.article>
          </section>
        </main>
      </div>
    </>
  );
}
