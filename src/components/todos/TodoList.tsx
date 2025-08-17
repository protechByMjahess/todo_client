'use client';

import { motion } from 'framer-motion';
import TodoItem from './TodoItem';
import { Todo } from '@/types/todo';

interface TodoListProps {
  todos: Todo[];
  onEdit: (todo: Todo) => void;
  onToggleCompletion: (todo: Todo) => void;
  onPin: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
  isOverdue: (dueDate: string) => boolean;
  emptyMessage?: string;
  emptyAction?: React.ReactNode;
}

export default function TodoList({
  todos,
  onEdit,
  onToggleCompletion,
  onPin,
  onDelete,
  isOverdue,
  emptyMessage = "No todos found",
  emptyAction
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-8 sm:py-12">
        <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🎯</div>
        <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">{emptyMessage}</h3>
        {emptyAction && (
          <div className="mt-4">
            {emptyAction}
          </div>
        )}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-lg shadow-md overflow-hidden"
    >
      <div className="divide-y divide-gray-200">
        {todos.map((todo, index) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            index={index}
            onEdit={onEdit}
            onToggleCompletion={onToggleCompletion}
            onPin={onPin}
            onDelete={onDelete}
            isOverdue={isOverdue}
          />
        ))}
      </div>
    </motion.div>
  );
}
