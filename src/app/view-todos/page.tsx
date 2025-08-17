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

interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

interface PaginatedResponse {
  data: Todo[];
  meta: PaginationMeta;
}

export default function ViewTodosPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { accessToken, user } = useAppSelector((state) => state.auth);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  
  // Filter state (these don't trigger API calls immediately)
  const [filterTitle, setFilterTitle] = useState('');
  const [filterDescription, setFilterDescription] = useState('');
  const [filterCompleted, setFilterCompleted] = useState<boolean | undefined>(undefined);
  const [filterPriority, setFilterPriority] = useState<number | 'all'>('all');
  const [filterMinPriority, setFilterMinPriority] = useState<number | ''>('');
  const [filterMaxPriority, setFilterMaxPriority] = useState<number | ''>('');
  const [filterDueDate, setFilterDueDate] = useState('');
  const [filterDueDateFrom, setFilterDueDateFrom] = useState('');
  const [filterDueDateTo, setFilterDueDateTo] = useState('');
  
  // Sorting state
  const [sortBy, setSortBy] = useState<'dueDate' | 'priority' | 'createdAt' | 'title'>('dueDate');

  // Filter tip state
  const [filterTipDismissed, setFilterTipDismissed] = useState(false);

  // Active filters state (these are the ones that actually get sent to the API)
  const [activeFilters, setActiveFilters] = useState({
    title: '',
    description: '',
    completed: undefined as boolean | undefined,
    priority: 'all' as number | 'all',
    minPriority: '' as number | '',
    maxPriority: '' as number | '',
    dueDate: '',
    dueDateFrom: '',
    dueDateTo: '',
    sortBy: 'dueDate' as 'dueDate' | 'priority' | 'createdAt' | 'title'
  });
  
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  // Build query parameters for the API using active filters
  const buildQueryParams = () => {
    const params = new URLSearchParams();
    
    // Pagination
    params.append('page', currentPage.toString());
    params.append('limit', pageSize.toString());
    
    // Text filters
    if (activeFilters.title.trim()) {
      params.append('title', activeFilters.title.trim());
    }
    if (activeFilters.description.trim()) {
      params.append('description', activeFilters.description.trim());
    }
    
    // Completion filter
    if (activeFilters.completed !== undefined) {
      params.append('completed', activeFilters.completed.toString());
    }
    
    // Priority filters
    if (activeFilters.priority !== 'all') {
      params.append('priority', activeFilters.priority.toString());
    } else {
      if (activeFilters.minPriority !== '') {
        params.append('minPriority', activeFilters.minPriority.toString());
      }
      if (activeFilters.maxPriority !== '') {
        params.append('maxPriority', activeFilters.maxPriority.toString());
      }
    }
    
    // Due date filters
    if (activeFilters.dueDate) {
      params.append('dueDate', activeFilters.dueDate);
    } else {
      if (activeFilters.dueDateFrom) {
        params.append('dueDateFrom', activeFilters.dueDateFrom);
      }
      if (activeFilters.dueDateTo) {
        params.append('dueDateTo', activeFilters.dueDateTo);
      }
    }
    
    // Sorting
    params.append('sortBy', activeFilters.sortBy);
    
    return params.toString();
  };

  // Fetch todos using TanStack Query with active filters
  const { data: paginatedTodos, isLoading, error, refetch } = useQuery({
    queryKey: [
      'todos', 
      currentPage, 
      pageSize, 
      activeFilters.title, 
      activeFilters.description, 
      activeFilters.completed, 
      activeFilters.priority, 
      activeFilters.minPriority, 
      activeFilters.maxPriority, 
      activeFilters.dueDate, 
      activeFilters.dueDateFrom, 
      activeFilters.dueDateTo, 
      activeFilters.sortBy
    ],
    queryFn: async (): Promise<PaginatedResponse> => {
      if (!accessToken) {
        throw new Error('No access token available');
      }

      const queryParams = buildQueryParams();
      const response = await fetch(`http://localhost:3005/todos?${queryParams}`, {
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

  const todos = paginatedTodos?.data || [];
  const meta = paginatedTodos?.meta;

  // Apply filters when refresh button is pressed
  const applyFilters = () => {
    setActiveFilters({
      title: filterTitle,
      description: filterDescription,
      completed: filterCompleted,
      priority: filterPriority,
      minPriority: filterMinPriority,
      maxPriority: filterMaxPriority,
      dueDate: filterDueDate,
      dueDateFrom: filterDueDateFrom,
      dueDateTo: filterDueDateTo,
      sortBy: sortBy
    });
    setCurrentPage(1); // Reset to first page when applying filters
  };

  // Handle page change
  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle page size change
  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setCurrentPage(1); // Reset to first page when changing page size
  };

  // Handle title filter change (no immediate API call)
  const handleTitleFilterChange = (value: string) => {
    setFilterTitle(value);
  };

  // Handle description filter change (no immediate API call)
  const handleDescriptionFilterChange = (value: string) => {
    setFilterDescription(value);
  };

  // Handle completion filter change (no immediate API call)
  const handleCompletionFilterChange = (newFilter: boolean | undefined) => {
    setFilterCompleted(newFilter);
  };

  // Handle priority filter change (no immediate API call)
  const handlePriorityFilterChange = (newPriority: number | 'all') => {
    setFilterPriority(newPriority);
    setFilterMinPriority('');
    setFilterMaxPriority('');
  };

  // Handle min priority filter change (no immediate API call)
  const handleMinPriorityFilterChange = (value: number | '') => {
    setFilterMinPriority(value);
    setFilterPriority('all');
  };

  // Handle max priority filter change (no immediate API call)
  const handleMaxPriorityFilterChange = (value: number | '') => {
    setFilterMaxPriority(value);
    setFilterPriority('all');
  };

  // Handle due date filter change (no immediate API call)
  const handleDueDateFilterChange = (value: string) => {
    setFilterDueDate(value);
    setFilterDueDateFrom('');
    setFilterDueDateTo('');
  };

  // Handle due date from filter change (no immediate API call)
  const handleDueDateFromFilterChange = (value: string) => {
    setFilterDueDateFrom(value);
    setFilterDueDate('');
  };

  // Handle due date to filter change (no immediate API call)
  const handleDueDateToFilterChange = (value: string) => {
    setFilterDueDateTo(value);
    setFilterDueDate('');
  };

  // Handle sort change (no immediate API call)
  const handleSortChange = (newSortBy: 'dueDate' | 'priority' | 'createdAt' | 'title') => {
    setSortBy(newSortBy);
  };

  // Clear all filters
  const clearAllFilters = () => {
    setFilterTitle('');
    setFilterDescription('');
    setFilterCompleted(undefined);
    setFilterPriority('all');
    setFilterMinPriority('');
    setFilterMaxPriority('');
    setFilterDueDate('');
    setFilterDueDateFrom('');
    setFilterDueDateTo('');
    setCurrentPage(1);
    
    // Also clear active filters
    setActiveFilters({
      title: '',
      description: '',
      completed: undefined,
      priority: 'all',
      minPriority: '',
      maxPriority: '',
      dueDate: '',
      dueDateFrom: '',
      dueDateTo: '',
      sortBy: 'dueDate'
    });
  };

  // Handle todo update
  const handleTodoUpdate = (updatedTodo: Todo) => {
    // Update the todos list in the cache
    queryClient.setQueryData(['todos', currentPage, pageSize, activeFilters.title, activeFilters.description, activeFilters.completed, activeFilters.priority, activeFilters.minPriority, activeFilters.maxPriority, activeFilters.dueDate, activeFilters.dueDateFrom, activeFilters.dueDateTo, activeFilters.sortBy], (oldData: PaginatedResponse | undefined) => {
      if (!oldData) return { data: [updatedTodo], meta: { page: 1, limit: 1, total: 1, totalPages: 1, hasNextPage: false, hasPrevPage: false } };
      return {
        ...oldData,
        data: oldData.data.map(todo => 
          todo.id === updatedTodo.id ? updatedTodo : todo
        )
      };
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
      queryClient.setQueryData(['todos', currentPage, pageSize, activeFilters.title, activeFilters.description, activeFilters.completed, activeFilters.priority, activeFilters.minPriority, activeFilters.maxPriority, activeFilters.dueDate, activeFilters.dueDateFrom, activeFilters.dueDateTo, activeFilters.sortBy], (oldData: PaginatedResponse | undefined) => {
        if (!oldData) return { data: [result], meta: { page: 1, limit: 1, total: 1, totalPages: 1, hasNextPage: false, hasPrevPage: false } };
        return {
          ...oldData,
          data: oldData.data.map(t => 
            t.id === result.id ? result : t
          )
        };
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
      queryClient.setQueryData(['todos', currentPage, pageSize, activeFilters.title, activeFilters.description, activeFilters.completed, activeFilters.priority, activeFilters.minPriority, activeFilters.maxPriority, activeFilters.dueDate, activeFilters.dueDateFrom, activeFilters.dueDateTo, activeFilters.sortBy], (oldData: PaginatedResponse | undefined) => {
        if (!oldData) return { data: [], meta: { page: 1, limit: 0, total: 0, totalPages: 0, hasNextPage: false, hasPrevPage: false } };
        return {
          ...oldData,
          data: oldData.data.filter(t => t.id !== todo.id),
          meta: {
            ...oldData.meta,
            total: oldData.meta.total - 1
          }
        };
      });
      
      console.log('Todo deleted successfully:', todo.id);
    } catch (error) {
      console.error('Error deleting todo:', error);
      // You could add a toast notification here for error handling
    }
  };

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
    { value: 'false', label: '⏳ Pending' },
    { value: 'true', label: '✅ Completed' },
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
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center h-auto sm:h-16 py-3 sm:py-0 space-y-3 sm:space-y-0">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button
                onClick={() => router.back()}
                className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm sm:text-base"
              >
                ← Back
              </button>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">View All Todos</h1>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
              <span className="text-sm sm:text-base text-gray-700">Welcome, {user?.name}</span>
              <Button
                onClick={() => router.push('/add-todo')}
                variant="primary"
                size="sm"
                icon="➕"
                className="w-full sm:w-auto"
              >
                <span className="hidden sm:inline">Add New Todo</span>
                <span className="sm:hidden">Add Todo</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 py-4 sm:py-6 lg:py-8">
        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8"
        >
          <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 lg:p-6">
            <div className="flex items-center">
              <div className="p-1.5 sm:p-2 bg-blue-100 rounded-lg">
                <span className="text-blue-600 text-lg sm:text-xl">📋</span>
              </div>
              <div className="ml-2 sm:ml-3 lg:ml-4">
                <p className="text-xs sm:text-sm font-medium text-gray-600">Total Todos</p>
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900">{meta?.total || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 lg:p-6">
            <div className="flex items-center">
              <div className="p-1.5 sm:p-2 bg-green-100 rounded-lg">
                <span className="text-green-600 text-lg sm:text-xl">✅</span>
              </div>
              <div className="ml-2 sm:ml-3 lg:ml-4">
                <p className="text-xs sm:text-sm font-medium text-gray-600">Completed</p>
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900">
                  {isLoading ? '...' : todos.filter(t => t.completed).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 lg:p-6">
            <div className="flex items-center">
              <div className="p-1.5 sm:p-2 bg-yellow-100 rounded-lg">
                <span className="text-yellow-600 text-lg sm:text-xl">⏳</span>
              </div>
              <div className="ml-2 sm:ml-3 lg:ml-4">
                <p className="text-xs sm:text-sm font-medium text-gray-600">Pending</p>
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900">
                  {isLoading ? '...' : todos.filter(t => !t.completed).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 lg:p-6">
            <div className="flex items-center">
              <div className="p-1.5 sm:p-2 bg-red-100 rounded-lg">
                <span className="text-red-600 text-lg sm:text-xl">🚨</span>
              </div>
              <div className="ml-2 sm:ml-3 lg:ml-4">
                <p className="text-xs sm:text-sm font-medium text-gray-600">Overdue</p>
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900">
                  {isLoading ? '...' : todos.filter(t => isOverdue(t.dueDate)).length}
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
          className="bg-white rounded-lg shadow-md p-3 sm:p-4 lg:p-6 mb-6 sm:mb-8"
        >
          {!filterTipDismissed && (
            <div className="mb-4 p-2 sm:p-3 bg-blue-50 border border-blue-200 rounded-md relative">
              <button
                onClick={() => setFilterTipDismissed(true)}
                className="absolute top-1.5 sm:top-2 right-1.5 sm:right-2 text-blue-400 hover:text-blue-600 transition-colors duration-200 text-sm sm:text-base"
                aria-label="Close tip"
              >
                ✕
              </button>
              <p className="text-xs sm:text-sm text-blue-700 pr-5 sm:pr-6">
                💡 <strong>Filter Tip:</strong> Set your filters below and click "Apply Filters & Refresh" to see the results. 
                Filters won't take effect until you refresh the data.
              </p>
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mb-4">
            {/* Title Search */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Title Search</label>
              <input
                type="text"
                placeholder="Search by title..."
                value={filterTitle}
                onChange={(e) => handleTitleFilterChange(e.target.value)}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Description Search */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Description Search</label>
              <input
                type="text"
                placeholder="Search by description..."
                value={filterDescription}
                onChange={(e) => handleDescriptionFilterChange(e.target.value)}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Status</label>
              <select
                value={filterCompleted === undefined ? 'all' : filterCompleted ? 'true' : 'false'}
                onChange={(e) => handleCompletionFilterChange(e.target.value === 'all' ? undefined : e.target.value === 'true')}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Priority</label>
              <select
                value={filterPriority}
                onChange={(e) => handlePriorityFilterChange(e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {priorityOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mb-4">
            {/* Min Priority */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Min Priority</label>
              <select
                value={filterMinPriority}
                onChange={(e) => handleMinPriorityFilterChange(e.target.value === '' ? '' : parseInt(e.target.value))}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Any</option>
                <option value="1">🌱 Low (1)</option>
                <option value="2">📋 Medium (2)</option>
                <option value="3">🔥 High (3)</option>
              </select>
            </div>

            {/* Max Priority */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Max Priority</label>
              <select
                value={filterMaxPriority}
                onChange={(e) => handleMaxPriorityFilterChange(e.target.value === '' ? '' : parseInt(e.target.value))}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Any</option>
                <option value="1">🌱 Low (1)</option>
                <option value="2">📋 Medium (2)</option>
                <option value="3">🔥 High (3)</option>
              </select>
            </div>

            {/* Due Date */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Due Date</label>
              <input
                type="date"
                value={filterDueDate}
                onChange={(e) => handleDueDateFilterChange(e.target.value)}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value as 'dueDate' | 'priority' | 'createdAt' | 'title')}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="dueDate">Due Date (Earliest First)</option>
                <option value="priority">Priority (High to Low)</option>
                <option value="createdAt">Creation Date (Newest First)</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mb-4">
            {/* Due Date From */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Due Date From</label>
              <input
                type="date"
                value={filterDueDateFrom}
                onChange={(e) => handleDueDateFromFilterChange(e.target.value)}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Due Date To */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Due Date To</label>
              <input
                type="date"
                value={filterDueDateTo}
                onChange={(e) => handleDueDateToFilterChange(e.target.value)}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Page Size */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Page Size</label>
              <select
                value={pageSize}
                onChange={(e) => handlePageSizeChange(parseInt(e.target.value))}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
            </div>
          </div>

          {/* Action Buttons - Separate Line */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4 mt-6">
            <Button
              onClick={() => {
                applyFilters();
                refetch();
              }}
              variant="outline"
              size="md"
              icon="🔄"
              className="w-full sm:w-auto"
            >
              <span className="hidden sm:inline">Apply Filters & Refresh</span>
              <span className="sm:hidden">Apply & Refresh</span>
              {(
                filterTitle !== activeFilters.title ||
                filterDescription !== activeFilters.description ||
                filterCompleted !== activeFilters.completed ||
                filterPriority !== activeFilters.priority ||
                filterMinPriority !== activeFilters.minPriority ||
                filterMaxPriority !== activeFilters.maxPriority ||
                filterDueDate !== activeFilters.dueDate ||
                filterDueDateFrom !== activeFilters.dueDateFrom ||
                filterDueDateTo !== activeFilters.dueDateTo ||
                sortBy !== activeFilters.sortBy
              ) && (
                <span className="ml-2 inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  Pending
                </span>
              )}
            </Button>
            <Button
              onClick={clearAllFilters}
              variant="outline"
              size="md"
              icon="🧹"
              className="w-full sm:w-auto"
            >
              <span className="hidden sm:inline">Clear Filters</span>
              <span className="sm:hidden">Clear</span>
            </Button>
          </div>
        </motion.div>

        {/* Todos List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-md overflow-hidden"
        >
          {todos.length === 0 ? (
            <div className="text-center py-8 sm:py-12">
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🎯</div>
              <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">No todos found</h3>
              <p className="text-sm sm:text-base text-gray-500 mb-4 px-4">
                {activeFilters.title || activeFilters.description || activeFilters.completed !== undefined || activeFilters.priority !== 'all' || activeFilters.minPriority !== '' || activeFilters.maxPriority !== '' || activeFilters.dueDate || activeFilters.dueDateFrom || activeFilters.dueDateTo
                  ? 'Try adjusting your filters or search terms'
                  : 'Create your first todo to get started!'
                }
              </p>
              {!activeFilters.title && !activeFilters.description && activeFilters.completed === undefined && activeFilters.priority === 'all' && activeFilters.minPriority === '' && activeFilters.maxPriority === '' && !activeFilters.dueDate && !activeFilters.dueDateFrom && !activeFilters.dueDateTo && (
                <Button
                  onClick={() => router.push('/add-todo')}
                  variant="primary"
                  size="md"
                  icon="➕"
                  className="w-full sm:w-auto"
                >
                  Create Todo
                </Button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {todos.map((todo, index) => (
                <motion.div
                  key={todo.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-3 sm:p-4 lg:p-6 hover:bg-gray-50 transition-colors duration-200 ${
                    todo.completed ? 'bg-green-50' : isOverdue(todo.dueDate) ? 'bg-red-50' : ''
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-3 lg:space-y-0">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                        <h3 className={`text-base sm:text-lg font-semibold ${
                          todo.completed ? 'line-through text-gray-500' : 'text-gray-900'
                        }`}>
                          {todo.title}
                        </h3>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(todo.priority)}`}>
                          {getPriorityLabel(todo.priority)}
                        </span>
                        {todo.completed && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            ✅ Completed
                          </span>
                        )}
                        {isOverdue(todo.dueDate) && !todo.completed && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            🚨 Overdue
                          </span>
                        )}
                      </div>
                      
                      <p className={`text-sm sm:text-base text-gray-600 mb-2 sm:mb-3 ${
                        todo.completed ? 'line-through' : ''
                      }`}>
                        {todo.description}
                      </p>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-gray-500">
                        <span>📅 Due: {formatDate(todo.dueDate)}</span>
                        <span>📝 Created: {formatDate(todo.createdAt)}</span>
                        {todo.updatedAt !== todo.createdAt && (
                          <span>✏️ Updated: {formatDate(todo.updatedAt)}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="lg:ml-4 flex-shrink-0">
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          icon="✏️"
                          onClick={() => {
                            setEditingTodo(todo);
                          }}
                          className="w-full sm:w-auto"
                        >
                          <span className="hidden sm:inline">Edit</span>
                          <span className="sm:hidden">✏️</span>
                        </Button>
                        <Button
                          variant={todo.completed ? "outline" : "primary"}
                          size="sm"
                          icon={todo.completed ? "↩️" : "✅"}
                          onClick={() => {
                            handleToggleCompletion(todo);
                          }}
                          className="w-full sm:w-auto"
                        >
                          <span className="hidden sm:inline">{todo.completed ? 'Reopen' : 'Complete'}</span>
                          <span className="sm:hidden">{todo.completed ? '↩️' : '✅'}</span>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          icon="🗑️"
                          onClick={() => {
                            handleDeleteTodo(todo);
                          }}
                          className="w-full sm:w-auto"
                        >
                          <span className="hidden sm:inline">Delete</span>
                          <span className="sm:hidden">🗑️</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Pagination */}
        {meta && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 sm:mt-8 bg-white rounded-lg shadow-md border border-gray-100 p-3 sm:p-4 lg:p-6"
          >
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
              {/* Page Info */}
              <div className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">
                Showing {((meta.page - 1) * meta.limit) + 1} to {Math.min(meta.page * meta.limit, meta.total)} of {meta.total} todos
              </div>
              
              {/* Pagination Controls */}
              <div className="flex items-center space-x-1 sm:space-x-2">
                <Button
                  onClick={() => handlePageChange(currentPage - 1)}
                  variant="outline"
                  size="sm"
                  icon="⬅️"
                  disabled={!meta.hasPrevPage || isLoading}
                  className="px-2 sm:px-3"
                >
                  <span className="hidden sm:inline">Previous</span>
                  <span className="sm:hidden">⬅️</span>
                </Button>
                
                <div className="flex items-center space-x-1">
                  {Array.from({ length: Math.min(5, meta.totalPages) }, (_, i) => {
                    let pageNum;
                    if (meta.totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= meta.totalPages - 2) {
                      pageNum = meta.totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-6 h-6 sm:w-8 sm:h-8 rounded-md text-xs sm:text-sm font-medium transition-colors duration-200 ${
                          pageNum === currentPage
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                        disabled={isLoading}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
                
                <Button
                  onClick={() => handlePageChange(currentPage + 1)}
                  variant="outline"
                  size="sm"
                  icon="➡️"
                  disabled={!meta.hasNextPage || isLoading}
                  className="px-2 sm:px-3"
                >
                  <span className="hidden sm:inline">Next</span>
                  <span className="sm:hidden">➡️</span>
                </Button>
              </div>
            </div>
          </motion.div>
        )}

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
