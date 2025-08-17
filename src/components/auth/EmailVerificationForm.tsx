'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { verifyEmail } from '@/store/features/auth/authSlice';

interface EmailVerificationFormProps {
  email: string;
}

export default function EmailVerificationForm({ 
  email
}: EmailVerificationFormProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isLoading, error: authError, isAuthenticated } = useAppSelector((state) => state.auth);
  
  const [verificationCode, setVerificationCode] = useState('');
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  // Navigate to dashboard after successful verification
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!verificationCode.trim()) {
      setError('Please enter the verification code');
      return;
    }
    
    if (verificationCode.length !== 6) {
      setError('Verification code must be 6 digits');
      return;
    }
    
    setError('');
    
    // Dispatch the verifyEmail action
    const result = await dispatch(verifyEmail({
      email,
      verificationCode: verificationCode.trim(),
    }));
    
    // Check if verification was successful
    if (verifyEmail.fulfilled.match(result)) {
      // Clear any local errors
      setError('');
      // Navigation will be handled by the useEffect below
    } else if (verifyEmail.rejected.match(result)) {
      setError(result.payload as string || 'Verification failed. Please try again.');
    }
  };

  const [resendMessage, setResendMessage] = useState('');
  const [isResending, setIsResending] = useState(false);

  const handleResendCode = async () => {
    setIsResending(true);
    setResendMessage('');
    
    try {
      const response = await fetch('/api/auth/resend-verification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setResendMessage('Verification code resent successfully! Check your email.');
        setCountdown(60);
        setCanResend(false);
        // Clear success message after 5 seconds
        setTimeout(() => setResendMessage(''), 5000);
      } else {
        setResendMessage(data.error || 'Failed to resend code. Please try again.');
        // Clear error message after 5 seconds
        setTimeout(() => setResendMessage(''), 5000);
      }
    } catch (error) {
      setResendMessage('Network error. Please check your connection.');
      // Clear error message after 5 seconds
      setTimeout(() => setResendMessage(''), 5000);
    } finally {
      setIsResending(false);
    }
  };

  const handleCodeChange = (value: string) => {
    // Only allow numbers and limit to 6 characters
    const numericValue = value.replace(/\D/g, '').slice(0, 6);
    setVerificationCode(numericValue);
    if (error) setError('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md mx-auto"
    >
      {/* Success Banner */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-center space-x-2 text-green-700">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">✓</div>
          </div>
          <span className="text-sm font-medium">Account created successfully! Please verify your email</span>
        </div>
      </div>

      {/* Email Display */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-center space-x-2 text-blue-700">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">📧</div>
          </div>
          <span className="text-sm font-medium">Verification code sent to: {email}</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full mx-auto mb-4 flex items-center justify-center"
          >
            <span className="text-white text-2xl font-bold">🔐</span>
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Verify Your Email</h2>
          <p className="text-gray-600">Enter the 6-digit code sent to your email</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Verification Code Field */}
          <div>
            <label htmlFor="verificationCode" className="block text-sm font-medium text-gray-700 mb-2">
              Verification Code
            </label>
            <div className="relative">
              <input
                type="text"
                id="verificationCode"
                value={verificationCode}
                onChange={(e) => handleCodeChange(e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200 text-center text-2xl font-mono tracking-widest ${
                  error ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-yellow-400'
                }`}
                placeholder="000000"
                maxLength={6}
              />
              {verificationCode && verificationCode.length === 6 && !error && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                </div>
              )}
            </div>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-600 text-sm mt-1 text-center"
              >
                {error}
              </motion.p>
            )}
            
            {/* Code Input Hints */}
            <div className="mt-2 text-center">
              <p className="text-xs text-gray-500">
                Enter the 6-digit code from your email
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading || verificationCode.length !== 6}
            className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all duration-200 ${
              isLoading || verificationCode.length !== 6
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 shadow-lg hover:shadow-xl'
            }`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Verifying...</span>
              </div>
            ) : (
              'Verify Email'
            )}
          </motion.button>
        </form>

        {/* Resend Code Section */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="text-center">
            <p className="text-gray-600 mb-3">Didn&apos;t receive the code?</p>
            
            {/* Resend Message */}
            {resendMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-3 p-3 rounded-lg text-sm ${
                  resendMessage.includes('successfully') 
                    ? 'bg-green-50 border border-green-200 text-green-700' 
                    : 'bg-red-50 border border-red-200 text-red-700'
                }`}
              >
                {resendMessage}
              </motion.div>
            )}
            
            {canResend ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleResendCode}
                disabled={isResending}
                className={`text-yellow-600 hover:text-yellow-700 font-medium hover:underline transition-colors duration-200 ${
                  isResending ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isResending ? 'Resending...' : 'Resend verification code'}
              </motion.button>
            ) : (
              <p className="text-gray-500 text-sm">
                Resend available in {countdown} seconds
              </p>
            )}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <span>🔒</span>
              <span>Secure Verification</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>⚡</span>
              <span>Instant Access</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>🛡️</span>
              <span>Protected Account</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Info */}
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500 mb-3">Check your spam folder if you don&apos;t see the email</p>
        <div className="flex items-center justify-center space-x-6 opacity-60">
          <span className="text-gray-400 font-semibold">Gmail</span>
          <span className="text-gray-400 font-semibold">Outlook</span>
          <span className="text-gray-400 font-semibold">Yahoo</span>
          <span className="text-gray-400 font-semibold">Other</span>
        </div>
      </div>
    </motion.div>
  );
}
