'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppSelector } from '../../store/hooks';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { Todo } from '../../types/todo';

interface TodoFormData {
  title: string;
  description: string;
  dueDate: string;
  priority: string;
}

interface AddTodoFormProps {
  onTodoAdded?: (todo: Todo) => void;
  onCancel?: () => void;
}

export default function AddTodoForm({ onTodoAdded, onCancel }: AddTodoFormProps) {
  const { accessToken, user } = useAppSelector((state) => state.auth);
  
  const [formData, setFormData] = useState<TodoFormData>({
    title: '',
    description: '',
    dueDate: '',
    priority: '1',
  });

  const [errors, setErrors] = useState<Partial<TodoFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Priority options with emojis and descriptions (3 is most important)
  const priorityOptions = [
    { value: '1', label: '🌱 Low', description: 'Not urgent, can wait' },
    { value: '2', label: '📋 Medium', description: 'Moderate priority' },
    { value: '3', label: '🔥 High', description: 'Most important and urgent' },
  ];

  const validateForm = (): boolean => {
    const newErrors: Partial<TodoFormData> = {};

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
    if (!accessToken || !user) {
      setErrors({ title: 'You must be logged in to create todos' });
      return;
    }

    setIsSubmitting(true);

    try {
      const todoData = {
        id: `todo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        title: formData.title.trim(),
        description: formData.description.trim(),
        dueDate: new Date(formData.dueDate).toISOString(),
        completed: false,
        isPinned: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        userId: user.id,
        priority: parseInt(formData.priority),
      };

      const response = await fetch('/api/todos/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify(todoData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create todo');
      }

      const result = await response.json();
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        dueDate: '',
        priority: '3',
      });
      setErrors({});
      
      // Call success callback
      if (onTodoAdded) {
        onTodoAdded(result.todo);
      }

      // Form submitted successfully

    } catch (error) {
      console.error('Error creating todo:', error);
      setErrors({ title: error instanceof Error ? error.message : 'Failed to create todo' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof TodoFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  console.log('AddTodoForm rendering, formData:', formData);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">
                ✨ Create New Todo
              </h2>
              <p className="text-green-100">
                Organize your tasks with style and precision
              </p>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-2xl">📝</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
                {/* Title Input */}
                <Input
                  id="title"
                  label="Task Title"
                  type="text"
                  value={formData.title}
                  onChange={(value) => handleInputChange('title', value)}
                  placeholder="What needs to be done?"
                  error={errors.title}
                  required
                  maxLength={100}
                  showValidation={true}
                />

                {/* Description Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Provide more details about this task..."
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent 
                      transition-all duration-200 placeholder-gray-400 resize-none h-24 text-gray-900
                      ${errors.description 
                        ? 'border-red-300 bg-red-50' 
                        : 'border-gray-300 hover:border-green-400'
                      }`}
                    required
                    maxLength={500}
                  />
                  {errors.description && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-600 text-sm mt-1"
                    >
                      {errors.description}
                    </motion.p>
                  )}
                  <div className="text-xs text-gray-500 mt-1 text-right">
                    {formData.description.length}/500
                  </div>
                </div>

                {/* Due Date and Priority Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Due Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Due Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="datetime-local"
                      value={formData.dueDate}
                      onChange={(e) => handleInputChange('dueDate', e.target.value)}
                      min={getMinDate()}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent 
                        transition-all duration-200 text-gray-900
                        ${errors.dueDate 
                          ? 'border-red-300 bg-red-50' 
                          : 'border-gray-300 hover:border-green-400'
                        }`}
                      required
                    />
                    {errors.dueDate && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-600 text-sm mt-1"
                      >
                        {errors.dueDate}
                      </motion.p>
                    )}
                  </div>

                  {/* Priority */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority Level
                    </label>
                    <select
                      value={formData.priority}
                      onChange={(e) => handleInputChange('priority', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent 
                        transition-all duration-200 hover:border-green-400 text-gray-900"
                    >
                      {priorityOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label} - {option.description}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={isSubmitting}
                    loadingText="Creating Todo..."
                    fullWidth
                    icon="🚀"
                    iconPosition="left"
                  >
                    Create Todo
                  </Button>
                  
                  {onCancel && (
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
                  )}
                </div>
              </motion.div>
        </form>
      </div>
    </motion.div>
  );
}
