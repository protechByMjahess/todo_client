'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAppSelector } from '@/store/hooks';
import Button from '@/components/ui/Button';
import EditTodoForm from '@/components/todos/EditTodoForm';

interface Todo {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  userId: string;
  priority: number;
}

export default function ViewTodosPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { accessToken, user } = useAppSelector((state) => state.auth);
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'pending'>('all');
  const [filterPriority, setFilterPriority] = useState<number | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  // Fetch todos using TanStack Query
  const { data: todos, isLoading, error, refetch } = useQuery({
    queryKey: ['todos'],
    queryFn: async (): Promise<Todo[]> => {
      if (!accessToken) {
        throw new Error('No access token available');
      }

      const response = await fetch('http://localhost:3005/todos', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Unauthorized - Please login again');
        }
        throw new Error(`Failed to fetch todos: ${response.statusText}`);
      }

      return response.json();
    },
    enabled: !!accessToken,
    retry: 1,
    refetchOnWindowFocus: false,
  });

  // Handle todo update
  const handleTodoUpdate = (updatedTodo: Todo) => {
    // Update the todos list in the cache
    queryClient.setQueryData(['todos'], (oldData: Todo[] | undefined) => {
      if (!oldData) return [updatedTodo];
      return oldData.map(todo => 
        todo.id === updatedTodo.id ? updatedTodo : todo
      );
    });
    
    // Close the edit form
    setEditingTodo(null);
    
    // Show success message (you could add a toast notification here)
    console.log('Todo updated successfully:', updatedTodo);
  };

  // Handle edit cancel
  const handleEditCancel = () => {
    setEditingTodo(null);
  };

  // Handle todo completion toggle
  const handleToggleCompletion = async (todo: Todo) => {
    if (!accessToken) {
      console.error('No access token available');
      return;
    }

    try {
      const updateData = {
        completed: !todo.completed,
      };

      const response = await fetch(`http://localhost:3005/todos/${todo.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify(updateData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update todo');
      }

      const result = await response.json();
      
      // Update the todos list in the cache
      queryClient.setQueryData(['todos'], (oldData: Todo[] | undefined) => {
        if (!oldData) return [result];
        return oldData.map(t => 
          t.id === result.id ? result : t
        );
      });
      
      console.log('Todo completion toggled successfully:', result);
    } catch (error) {
      console.error('Error toggling todo completion:', error);
      // You could add a toast notification here for error handling
    }
  };

  // Handle todo deletion
  const handleDeleteTodo = async (todo: Todo) => {
    if (!accessToken) {
      console.error('No access token available');
      return;
    }

    // Confirm deletion with user
    if (!confirm(`Are you sure you want to delete "${todo.title}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:3005/todos/${todo.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to delete todo');
      }
      
      // Remove the todo from the cache
      queryClient.setQueryData(['todos'], (oldData: Todo[] | undefined) => {
        if (!oldData) return [];
        return oldData.filter(t => t.id !== todo.id);
      });
      
      console.log('Todo deleted successfully:', todo.id);
    } catch (error) {
      console.error('Error deleting todo:', error);
      // You could add a toast notification here for error handling
    }
  };

  // Filter and search todos
  const filteredTodos = todos?.filter(todo => {
    // Status filter
    if (filterStatus === 'completed' && !todo.completed) return false;
    if (filterStatus === 'pending' && todo.completed) return false;
    
    // Priority filter
    if (filterPriority !== 'all' && todo.priority !== filterPriority) return false;
    
    // Search filter
    if (searchTerm && !todo.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !todo.description.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    return true;
  }) || [];

  // Priority options
  const priorityOptions = [
    { value: 'all', label: 'All Priorities' },
    { value: 1, label: '🌱 Low Priority' },
    { value: 2, label: '📋 Medium Priority' },
    { value: 3, label: '🔥 High Priority' },
  ];

  // Status options
  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: '⏳ Pending' },
    { value: 'completed', label: '✅ Completed' },
  ];

  const getPriorityColor = (priority: number) => {
    switch (priority) {
      case 1: return 'bg-green-100 text-green-800 border-green-200';
      case 2: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 3: return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityLabel = (priority: number) => {
    switch (priority) {
      case 1: return '🌱 Low';
      case 2: return '📋 Medium';
      case 3: return '🔥 High';
      default: return '❓ Unknown';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date() && !todos?.find(t => t.id === todos.find(t => t.dueDate === dueDate)?.id)?.completed;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your todos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-600 text-2xl">⚠️</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Todos</h2>
          <p className="text-gray-600 mb-4">{error.message}</p>
          <div className="space-y-2">
            <Button
              onClick={() => refetch()}
              variant="primary"
              size="md"
              icon="🔄"
            >
              Try Again
            </Button>
            <Button
              onClick={() => router.push('/dashboard')}
              variant="outline"
              size="md"
              icon="🏠"
            >
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.back()}
                className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
              >
                ← Back
              </button>
              <h1 className="text-2xl font-bold text-gray-900">View All Todos</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user?.name}</span>
              <Button
                onClick={() => router.push('/add-todo')}
                variant="primary"
                size="sm"
                icon="➕"
              >
                Add New Todo
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <span className="text-blue-600 text-xl">📋</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Todos</p>
                <p className="text-2xl font-semibold text-gray-900">{todos?.length || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <span className="text-green-600 text-xl">✅</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {todos?.filter(t => t.completed).length || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <span className="text-yellow-600 text-xl">⏳</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {todos?.filter(t => !t.completed).length || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <span className="text-red-600 text-xl">🚨</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Overdue</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {todos?.filter(t => isOverdue(t.dueDate)).length || 0}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-md p-6 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                type="text"
                placeholder="Search todos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as 'all' | 'completed' | 'pending')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {priorityOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Refresh Button */}
            <div className="flex items-end">
              <Button
                onClick={() => refetch()}
                variant="outline"
                size="md"
                icon="🔄"
                fullWidth
              >
                Refresh
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Todos List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-md overflow-hidden"
        >
          {filteredTodos.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No todos found</h3>
              <p className="text-gray-500 mb-4">
                {searchTerm || filterStatus !== 'all' || filterPriority !== 'all' 
                  ? 'Try adjusting your filters or search terms'
                  : 'Create your first todo to get started!'
                }
              </p>
              {!searchTerm && filterStatus === 'all' && filterPriority === 'all' && (
                <Button
                  onClick={() => router.push('/add-todo')}
                  variant="primary"
                  size="md"
                  icon="➕"
                >
                  Create Todo
                </Button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredTodos.map((todo, index) => (
                <motion.div
                  key={todo.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-6 hover:bg-gray-50 transition-colors duration-200 ${
                    todo.completed ? 'bg-green-50' : isOverdue(todo.dueDate) ? 'bg-red-50' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className={`text-lg font-semibold ${
                          todo.completed ? 'line-through text-gray-500' : 'text-gray-900'
                        }`}>
                          {todo.title}
                        </h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(todo.priority)}`}>
                          {getPriorityLabel(todo.priority)}
                        </span>
                        {todo.completed && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            ✅ Completed
                          </span>
                        )}
                        {isOverdue(todo.dueDate) && !todo.completed && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            🚨 Overdue
                          </span>
                        )}
                      </div>
                      
                      <p className={`text-gray-600 mb-3 ${
                        todo.completed ? 'line-through' : ''
                      }`}>
                        {todo.description}
                      </p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>📅 Due: {formatDate(todo.dueDate)}</span>
                        <span>📝 Created: {formatDate(todo.createdAt)}</span>
                        {todo.updatedAt !== todo.createdAt && (
                          <span>✏️ Updated: {formatDate(todo.updatedAt)}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="ml-4 flex-shrink-0">
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          icon="✏️"
                          onClick={() => {
                            setEditingTodo(todo);
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          variant={todo.completed ? "outline" : "primary"}
                          size="sm"
                          icon={todo.completed ? "↩️" : "✅"}
                          onClick={() => {
                            handleToggleCompletion(todo);
                          }}
                        >
                          {todo.completed ? 'Reopen' : 'Complete'}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          icon="🗑️"
                          onClick={() => {
                            handleDeleteTodo(todo);
                          }}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Edit Todo Form */}
        <AnimatePresence>
          {editingTodo && (
            <EditTodoForm
              todo={editingTodo}
              onSave={handleTodoUpdate}
              onCancel={handleEditCancel}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
