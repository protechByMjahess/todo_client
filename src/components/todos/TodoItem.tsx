'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { Todo } from '@/types/todo';

interface TodoItemProps {
  todo: Todo;
  index: number;
  onEdit: (todo: Todo) => void;
  onToggleCompletion: (todo: Todo) => void;
  onPin: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
  isOverdue: (dueDate: string) => boolean;
}

export default function TodoItem({
  todo,
  index,
  onEdit,
  onToggleCompletion,
  onPin,
  onDelete,
  isOverdue
}: TodoItemProps) {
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

  return (
    <motion.div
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
            {todo.isPinned && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                📌 Pinned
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
              onClick={() => onEdit(todo)}
              className="w-full sm:w-auto"
            >
              <span className="hidden sm:inline">Edit</span>
              <span className="sm:hidden">✏️</span>
            </Button>
            <Button
              variant={todo.isPinned ? "primary" : "outline"}
              size="sm"
              icon={todo.isPinned ? "📌" : "📍"}
              onClick={() => onPin(todo)}
              className="w-full sm:w-auto"
            >
              <span className="hidden sm:inline">{todo.isPinned ? 'Unpin' : 'Pin'}</span>
              <span className="sm:hidden">{todo.isPinned ? '📌' : '📍'}</span>
            </Button>
            <Button
              variant={todo.completed ? "outline" : "primary"}
              size="sm"
              icon={todo.completed ? "↩️" : "✅"}
              onClick={() => onToggleCompletion(todo)}
              className="w-full sm:w-auto"
            >
              <span className="hidden sm:inline">{todo.completed ? 'Reopen' : 'Complete'}</span>
              <span className="sm:hidden">{todo.completed ? '↩️' : '✅'}</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              icon="🗑️"
              onClick={() => onDelete(todo)}
              className="w-full sm:w-auto"
            >
              <span className="hidden sm:inline">Delete</span>
              <span className="sm:hidden">🗑️</span>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
