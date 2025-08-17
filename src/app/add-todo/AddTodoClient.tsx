'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import AddTodoForm from '../../components/todos/AddTodoForm';

export default function AddTodoClient() {
  const router = useRouter();
  const [showForm, setShowForm] = useState(true);
  const [createdTodos, setCreatedTodos] = useState<any[]>([]);

  const handleTodoAdded = (todo: any) => {
    setCreatedTodos(prev => [todo, ...prev]);
    // Show success message
    setTimeout(() => {
      setShowForm(false);
      setTimeout(() => setShowForm(true), 100);
    }, 1000);
  };

  const handleCancel = () => {
    // Navigate back to the previous route
    router.back();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-4">
            ✨ Todo Management
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Create, organize, and track your tasks with our beautiful and intuitive todo system
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <section aria-label="Todo Creation Form" className="lg:col-span-2">
            <AddTodoForm
              onTodoAdded={handleTodoAdded}
              onCancel={handleCancel}
            />
          </section>

          {/* Recent Todos Section */}
          <aside aria-label="Recent Todos and Features" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                📋 Recent Todos
                <span className="ml-2 bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                  {createdTodos.length}
                </span>
              </h3>
              
              {createdTodos.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-2" aria-hidden="true">🎯</div>
                  <p className="text-gray-500">No todos created yet</p>
                  <p className="text-sm text-gray-400">Create your first todo to get started!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {createdTodos.slice(0, 5).map((todo, index) => (
                    <motion.div
                      key={todo.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gray-50 rounded-lg p-4 border-l-4 border-green-500"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800 mb-1">
                            {todo.title}
                          </h4>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {todo.description}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              todo.priority === 1 ? 'bg-green-100 text-green-800' :
                              todo.priority === 2 ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {todo.priority === 1 ? '🌱 Low' :
                               todo.priority === 2 ? '📋 Medium' :
                               '🔥 High'}
                            </span>
                            <span className="text-xs text-gray-500">
                              Due: {new Date(todo.dueDate).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="text-xs text-gray-400 ml-2">
                          {new Date(todo.createdAt).toLocaleTimeString()}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Features Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4">🚀 Features</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm" aria-hidden="true">✓</span>
                  </div>
                  <span className="text-gray-700">Beautiful UI with animations</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm" aria-hidden="true">✓</span>
                  </div>
                  <span className="text-gray-700">Priority levels with emojis</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm" aria-hidden="true">✓</span>
                  </div>
                  <span className="text-gray-700">Real-time validation</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm" aria-hidden="true">✓</span>
                  </div>
                  <span className="text-gray-700">JWT authentication</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm" aria-hidden="true">✓</span>
                  </div>
                  <span className="text-gray-700">Responsive design</span>
                </div>
              </div>
            </motion.div>
          </aside>
        </div>
      </div>
    </div>
  );
}
