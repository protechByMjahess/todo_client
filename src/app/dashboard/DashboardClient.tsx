'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/features/auth/authSlice';
import { tokenRefreshService } from '@/services/tokenRefreshService';

export default function DashboardClient() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isLoading, accessToken } = useAppSelector((state) => state.auth);

  const handleLogout = async () => {
    if (accessToken) {
      await dispatch(logout(accessToken));
      router.push('/');
    }
  };

  useEffect(() => {
    // Start token refresh service when authenticated
    if (isAuthenticated && !isLoading) {
      tokenRefreshService.startTokenRefresh();
    }

    // Cleanup token refresh service on unmount
    return () => {
      tokenRefreshService.stopTokenRefresh();
    };
  }, [isAuthenticated, isLoading]);

  useEffect(() => {
    // If not authenticated and not loading, redirect to login
    if (!isLoading && !isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                <span className="text-white text-xl font-bold" aria-hidden="true">✓</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                TaskMaster
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user?.name}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                aria-label="Logout from TaskMaster"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <section aria-label="Quick Actions" className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-blue-600 text-lg" aria-hidden="true">⚡</span>
                  </span>
                  Quick Actions
                </h2>
                <div className="space-y-3">
                  <button
                    onClick={() => router.push('/add-todo')}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 shadow-md"
                    aria-label="Add new todo task"
                  >
                    <span className="flex items-center justify-center">
                      <svg className="w-5 h-5 mr-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add New Todo
                    </span>
                  </button>
                  <button
                    onClick={() => router.push('/view-todos')}
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 shadow-md"
                    aria-label="View all todo tasks"
                  >
                    <span className="flex items-center justify-center">
                      <span className="mr-2" aria-hidden="true">📋</span>
                      View All Todos
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Welcome Section */}
          <section aria-label="Welcome Message" className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl" aria-hidden="true">🎯</span>
                  </div>
                  <h2 className="text-3xl font-bold mb-4">Welcome to Your Dashboard!</h2>
                  <p className="text-blue-100 text-lg leading-relaxed max-w-2xl mx-auto">
                    Ready to boost your productivity? Create new tasks, organize your priorities, and track your progress with our intuitive todo management system.
                  </p>
                </div>
              </div>
            </motion.div>
          </section>
        </div>

        {/* Getting Started Section */}
        <section aria-label="Getting Started Guide" className="mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg border border-gray-100 p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Getting Started</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="text-center p-6 bg-blue-50 rounded-xl border border-blue-100">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Create Your First Task</h3>
                <p className="text-gray-600">Start by adding a simple task to get familiar with the system</p>
              </article>
              
              <article className="text-center p-6 bg-green-50 rounded-xl border border-green-100">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl" aria-hidden="true">🎯</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Set Priorities</h3>
                <p className="text-gray-600">Use our priority system to focus on what matters most</p>
              </article>
              
              <article className="text-center p-6 bg-purple-50 rounded-xl border border-purple-100">
                <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl" aria-hidden="true">📊</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Track Progress</h3>
                <p className="text-gray-600">Monitor your tasks and celebrate your achievements</p>
              </article>
            </div>
          </motion.div>
        </section>

        {/* Features Overview */}
        <section aria-label="Features and Tips" className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                <span className="text-green-600 text-lg" aria-hidden="true">🚀</span>
              </span>
              Key Features
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full" aria-hidden="true"></div>
                <span className="text-gray-700">Smart priority management</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full" aria-hidden="true"></div>
                <span className="text-gray-700">Real-time updates</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full" aria-hidden="true"></div>
                <span className="text-gray-700">Secure authentication</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full" aria-hidden="true"></div>
                <span className="text-gray-700">Responsive design</span>
              </div>
            </div>
          </article>

          <article className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                <span className="text-purple-600 text-lg" aria-hidden="true">💡</span>
              </span>
              Tips for Success
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full" aria-hidden="true"></div>
                <span className="text-gray-700">Break large tasks into smaller ones</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full" aria-hidden="true"></div>
                <span className="text-gray-700">Set realistic due dates</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full" aria-hidden="true"></div>
                <span className="text-gray-700">Review and update regularly</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full" aria-hidden="true"></div>
                <span className="text-gray-700">Celebrate completed tasks</span>
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
