'use client';

import { useEffect, useCallback } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { loadTokensFromStorage, validateAndRefreshTokens } from '@/store/features/auth/authSlice';
import { tokenRefreshService } from '@/services/tokenRefreshService';

interface TokenValidatorProps {
  children: React.ReactNode;
}

export default function TokenValidator({ children }: TokenValidatorProps) {
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.auth);

  // Function to check if token is expired
  const isTokenExpired = (token: string): boolean => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expirationTime = payload.exp * 1000; // Convert to milliseconds
      const currentTime = Date.now();
      return currentTime >= expirationTime;
    } catch (error) {
      console.error('Error decoding JWT:', error);
      return true; // Assume expired if we can't decode
    }
  };

  // Function to check if token is expiring soon (within 2 minutes)
  const isTokenExpiringSoon = (token: string): boolean => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expirationTime = payload.exp * 1000; // Convert to milliseconds
      const currentTime = Date.now();
      const timeUntilExpiry = expirationTime - currentTime;
      return timeUntilExpiry < 2 * 60 * 1000; // Less than 2 minutes
    } catch (error) {
      console.error('Error decoding JWT:', error);
      return true; // Assume expiring soon if we can't decode
    }
  };

  // Function to clear tokens from storage and state
  const clearTokens = useCallback(async () => {
    try {
      // Clear tokens from storage
      await import('@/utils/storage').then(({ removeItem }) => {
        removeItem('accessToken');
        removeItem('refreshToken');
        removeItem('user');
      });
      
      // Clear auth state
      dispatch({ type: 'auth/clearAuth' });
      
      // Redirect to login page
      if (typeof window !== 'undefined') {
        window.location.href = '/';
      }
    } catch (error) {
      console.error('Error clearing tokens:', error);
    }
  }, [dispatch]);

  // Function to validate and refresh tokens if needed
  const validateAndRefreshTokensIfNeeded = useCallback(async (email: string, refreshToken: string) => {
    try {
      const result = await dispatch(validateAndRefreshTokens({ email, refreshToken }));
      
      if (validateAndRefreshTokens.fulfilled.match(result)) {
        console.log('Tokens validated and refreshed successfully during initialization');
        // Start the token refresh service for proactive refresh
        tokenRefreshService.startTokenRefresh();
      } else {
        console.error('Failed to validate and refresh tokens during initialization:', result.payload);
        // If validation fails (including 401), stop the service and clear tokens
        tokenRefreshService.stopTokenRefresh();
        
        // Clear tokens from storage and state
        await clearTokens();
      }
    } catch (error) {
      console.error('Error validating and refreshing tokens during initialization:', error);
      tokenRefreshService.stopTokenRefresh();
      
      // Clear tokens from storage and state
      await clearTokens();
    }
  }, [dispatch, clearTokens]);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // First, try to load tokens from storage
        const result = await dispatch(loadTokensFromStorage());
        
        if (loadTokensFromStorage.fulfilled.match(result)) {
          // Tokens loaded successfully, now check if they need refresh
          const { accessToken: loadedAccessToken, refreshToken: loadedRefreshToken, user: loadedUser } = result.payload;
          
          if (loadedAccessToken && loadedRefreshToken && loadedUser) {
            // Check if access token is expired or about to expire
            if (isTokenExpired(loadedAccessToken)) {
              console.log('Access token expired, refreshing...');
              await validateAndRefreshTokensIfNeeded(loadedUser.email, loadedRefreshToken);
            } else if (isTokenExpiringSoon(loadedAccessToken)) {
              console.log('Access token expiring soon, refreshing...');
              await validateAndRefreshTokensIfNeeded(loadedUser.email, loadedRefreshToken);
            } else {
              console.log('Tokens are valid, starting refresh service...');
              // Start the token refresh service for proactive refresh
              tokenRefreshService.startTokenRefresh();
            }
          }
        } else {
          console.log('No tokens found in storage');
        }
      } catch (error) {
        console.error('Error during auth initialization:', error);
      }
    };

    initializeAuth();
  }, [dispatch, validateAndRefreshTokensIfNeeded]);

  // Cleanup token refresh service on unmount
  useEffect(() => {
    return () => {
      tokenRefreshService.stopTokenRefresh();
    };
  }, []);

  // Don't render children until initial auth check is complete
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Initializing...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
