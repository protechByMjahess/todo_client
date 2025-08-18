'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppSelector } from '@/store/hooks';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Todo } from '@/types/todo';

interface EditTodoFormProps {
  todo: Todo;
  onSave: (updatedTodo: Todo) => void;
  onCancel: () => void;
}

export default function EditTodoForm({ todo, onSave, onCancel }: EditTodoFormProps) {
  const { accessToken } = useAppSelector((state) => state.auth);
  
  const [formData, setFormData] = useState({
    title: todo.title,
    description: todo.description,
    priority: todo.priority.toString(),
    dueDate: todo.dueDate.slice(0, 16), // Format for datetime-local input
    completed: todo.completed,
    isPinned: todo.isPinned,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Priority options with emojis and descriptions
  const priorityOptions = [
    { value: '1', label: '🌱 Low', description: 'Not urgent, can wait' },
    { value: '2', label: '📋 Medium', description: 'Moderate priority' },
    { value: '3', label: '🔥 High', description: 'Most important and urgent' },
  ];

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required';
    } else {
      const selectedDate = new Date(formData.dueDate);
      const now = new Date();
      if (selectedDate < now) {
        newErrors.dueDate = 'Due date cannot be in the past';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    if (!accessToken) {
      setErrors({ title: 'You must be logged in to edit todos' });
      return;
    }

    setIsSubmitting(true);

    try {
      const updateData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        priority: parseInt(formData.priority),
        dueDate: new Date(formData.dueDate).toISOString(),
        completed: formData.completed,
        isPinned: formData.isPinned,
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
      
      // Call success callback with updated todo
      onSave(result);
      
    } catch (error) {
      console.error('Error updating todo:', error);
      setErrors({ title: error instanceof Error ? error.message : 'Failed to update todo' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onCancel();
        }
      }}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">
                ✏️ Edit Todo
              </h2>
              <p className="text-blue-100">
                Update your task details and status
              </p>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-2xl">📝</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {/* Title Input */}
          <Input
            id="title"
            label="Title"
            type="text"
            value={formData.title}
            onChange={(value) => handleInputChange('title', value)}
            placeholder="Enter task title..."
            error={errors.title}
            required
            maxLength={100}
            showValidation={true}
          />

          {/* Description Input */}
          <Input
            id="description"
            label="Description"
            type="text"
            value={formData.description}
            onChange={(value) => handleInputChange('description', value)}
            placeholder="Describe what needs to be done..."
            error={errors.description}
            required
            maxLength={500}
            showValidation={true}
          />

          {/* Priority and Completion Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Priority */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority Level
              </label>
              <select
                value={formData.priority}
                onChange={(e) => handleInputChange('priority', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                  transition-all duration-200 hover:border-blue-400 text-gray-900"
              >
                {priorityOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label} - {option.description}
                  </option>
                ))}
              </select>
            </div>

            {/* Due Date Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Due Date
              </label>
              <input
                type="datetime-local"
                value={formData.dueDate}
                onChange={(e) => handleInputChange('dueDate', e.target.value)}
                min={getMinDate()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                  transition-all duration-200 hover:border-blue-400 text-gray-900"
              />
              {errors.dueDate && <p className="text-xs text-red-500 mt-1">{errors.dueDate}</p>}
            </div>

            {/* Completion Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.completed}
                    onChange={(e) => handleInputChange('completed', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 text-gray-900"
                  />
                  <span className="ml-2 text-gray-700">Mark as completed</span>
                </label>
              </div>
            </div>

            {/* Pin Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pin Status
              </label>
              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.isPinned}
                    onChange={(e) => handleInputChange('isPinned', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 text-gray-900"
                  />
                  <span className="ml-2 text-gray-700">Pin this task</span>
                </label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={isSubmitting}
              loadingText="Updating Todo..."
              fullWidth
              icon="💾"
              iconPosition="left"
            >
              Save Changes
            </Button>
            
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={onCancel}
              fullWidth
              icon="❌"
              iconPosition="left"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
