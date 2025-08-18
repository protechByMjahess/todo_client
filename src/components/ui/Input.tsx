'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface InputProps {
  id: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'number';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  maxLength?: number;
  showValidation?: boolean;
  className?: string;
}

export default function Input({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
  maxLength,
  showValidation = false,
  className = '',
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const inputType = type === 'password' && showPassword ? 'text' : type;
  
  const hasValue = value.trim().length > 0;
  const isValid = showValidation && hasValue && !error;
  const hasError = !!error;

  const baseInputClasses = `
    w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent 
    transition-all duration-200 placeholder-gray-400 text-gray-900
  `;

  const inputClasses = `
    ${baseInputClasses}
    ${hasError 
      ? 'border-red-300 bg-red-50' 
      : isValid 
        ? 'border-green-400 bg-green-50' 
        : 'border-gray-300 hover:border-green-400'
    }
    ${className}
  `;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      
      <div className="relative">
        <input
          id={id}
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          required={required}
          maxLength={maxLength}
          className={inputClasses}
        />
        
        {/* Password Toggle Button */}
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            {showPassword ? '👁️' : '👁️‍🗨️'}
          </button>
        )}
        
        {/* Validation Checkmark */}
        {isValid && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
          </div>
        )}
        
        {/* Focus Ring Animation */}
        {isFocused && !hasError && !isValid && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute inset-0 border-2 border-green-400 rounded-lg pointer-events-none"
          />
        )}
      </div>
      
      {/* Error Message */}
      {hasError && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-600 text-sm mt-1"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
