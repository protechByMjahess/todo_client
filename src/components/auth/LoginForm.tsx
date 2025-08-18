'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { login } from '@/store/features/auth/authSlice';
import ResetPasswordForm from './ResetPasswordForm';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

interface LoginFormData {
  email: string;
  password: string;
}

interface LoginFormProps {
  onSwitchToSignup: () => void;
}

export default function LoginForm({ onSwitchToSignup }: LoginFormProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isLoading, error: authError, isAuthenticated } = useAppSelector((state) => state.auth);
  
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Partial<LoginFormData>>({});
  const [successMessage, setSuccessMessage] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [forgotPasswordLoading, setForgotPasswordLoading] = useState(false);
  const [forgotPasswordMessage, setForgotPasswordMessage] = useState('');

  const validateForm = () => {
    const newErrors: Partial<LoginFormData> = {};
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setErrors({});
    
    // Dispatch the login action
    const result = await dispatch(login({
      email: formData.email,
      password: formData.password,
    }));
    
    // Check if login was successful
    if (login.fulfilled.match(result)) {
      setSuccessMessage('Welcome back! Redirecting to dashboard... 🚀');
      // Navigation will be handled by the useEffect below
    } else if (login.rejected.match(result)) {
      setErrors({ email: result.payload as string || 'Login failed. Please check your credentials.' });
    }
  };

  const handleInputChange = (field: keyof LoginFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!forgotPasswordEmail.trim()) {
      setForgotPasswordMessage('Please enter your email address');
      return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotPasswordEmail)) {
      setForgotPasswordMessage('Please enter a valid email address');
      return;
    }
    
    setForgotPasswordLoading(true);
    setForgotPasswordMessage('');
    
    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: forgotPasswordEmail }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setForgotPasswordMessage('Reset code sent! Check your email and enter it below.');
        setForgotPasswordEmail('');
        setTimeout(() => {
          setShowForgotPassword(false);
          setShowResetPassword(true);
        }, 2000);
      } else {
        setForgotPasswordMessage(data.error || 'Failed to send reset instructions');
      }
    } catch (error) {
      setForgotPasswordMessage('An error occurred. Please try again.');
    } finally {
      setForgotPasswordLoading(false);
    }
  };

  // Navigate to dashboard after successful login
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md mx-auto"
    >
      {/* Welcome Back Banner */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-center space-x-2 text-green-700">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">👋</div>
          </div>
          <span className="text-sm font-medium">Welcome back! We missed you</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-3 mb-6">
        <div className="flex items-center justify-center space-x-2 text-purple-700">
          <div className="animate-bounce">📊</div>
          <span className="text-sm font-medium">You have 5 pending tasks waiting for you!</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center"
          >
            <span className="text-white text-2xl font-bold">🔑</span>
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
          <p className="text-gray-600">Continue your productivity journey</p>
        </div>

        {/* Success Message */}
        <AnimatePresence>
          {successMessage && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6"
            >
              <p className="text-green-800 text-center font-medium">{successMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Field */}
          <Input
            id="email"
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(value) => handleInputChange('email', value)}
            placeholder="your@email.com"
            error={errors.email}
            required
            showValidation={true}
          />

          {/* Password Field */}
          <Input
            id="password"
            label="Password"
            type="password"
            value={formData.password}
            onChange={(value) => handleInputChange('password', value)}
            placeholder="Enter your password"
            error={errors.password}
            required
          />

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded text-gray-900"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                Remember me
              </label>
            </div>
            <div className="text-sm">
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                className="font-medium text-green-600 hover:text-green-500 hover:underline"
              >
                Forgot password?
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isLoading}
            loadingText="Signing In..."
          >
            Sign In to Dashboard
          </Button>
        </form>



        {/* Trust Indicators */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <span>🔒</span>
              <span>256-bit SSL</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>🛡️</span>
              <span>GDPR Compliant</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>⭐</span>
              <span>4.9/5 Rating</span>
            </div>
          </div>
        </div>

        {/* Switch to Signup */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Don&apos;t have an account?{' '}
            <button
              onClick={onSwitchToSignup}
              className="text-green-600 hover:text-green-700 font-medium hover:underline transition-colors duration-200"
            >
              Sign up here
            </button>
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {showForgotPassword && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowForgotPassword(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full border border-gray-100"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header - Matching login form style */}
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                  className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center"
                >
                  <span className="text-white text-2xl font-bold">🔐</span>
                </motion.div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Reset Password</h3>
                <p className="text-gray-600">Enter your email to receive reset instructions</p>
              </div>

              <form onSubmit={handleForgotPassword} className="space-y-6">
                {/* Email Field - Matching login form style */}
                <Input
                  id="forgot-email"
                  label="Email Address"
                  type="email"
                  value={forgotPasswordEmail}
                  onChange={(value) => setForgotPasswordEmail(value)}
                  placeholder="your@email.com"
                  required
                  showValidation={true}
                />

                {/* Message Display - Matching login form style */}
                {forgotPasswordMessage && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`rounded-lg p-4 ${
                      forgotPasswordMessage.includes('sent') 
                        ? 'bg-green-50 border border-green-200' 
                        : 'bg-red-50 border border-red-200'
                    }`}
                  >
                    <p className={`text-sm font-medium text-center ${
                      forgotPasswordMessage.includes('sent') ? 'text-green-800' : 'text-red-800'
                    }`}>
                      {forgotPasswordMessage}
                    </p>
                  </motion.div>
                )}

                {/* Buttons - Matching login form style */}
                <div className="flex space-x-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForgotPassword(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    loading={forgotPasswordLoading}
                    loadingText="Sending..."
                    className="flex-1"
                  >
                    Send Reset Link
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reset Password Form */}
      <AnimatePresence>
        {showResetPassword && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <ResetPasswordForm
              onBack={() => {
                setShowResetPassword(false);
                setShowForgotPassword(true);
              }}
              onSuccess={() => {
                setShowResetPassword(false);
                setShowForgotPassword(false);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Social Proof */}
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500 mb-3">Join thousands of productive users</p>
        <div className="flex items-center justify-center space-x-6 opacity-60">
          <span className="text-gray-400 font-semibold">Google</span>
          <span className="text-gray-400 font-semibold">Microsoft</span>
          <span className="text-gray-400 font-semibold">Apple</span>
          <span className="text-gray-400 font-semibold">Netflix</span>
        </div>
      </div>
    </motion.div>
  );
}
