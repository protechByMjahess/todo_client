import { store } from '@/store/store';
import { refreshTokens, logout } from '@/store/features/auth/authSlice';

class TokenRefreshService {
  private refreshTimer: NodeJS.Timeout | null = null;
  private readonly REFRESH_INTERVAL = 13 * 60 * 1000; // 13 minutes (1-2 minutes before 15-minute expiration)
  private readonly MAX_RETRY_ATTEMPTS = 3;
  private retryCount = 0;

  startTokenRefresh() {
    this.stopTokenRefresh(); // Clear any existing timer
    
    this.refreshTimer = setInterval(() => {
      this.refreshTokensProactively();
    }, this.REFRESH_INTERVAL);
  }

  stopTokenRefresh() {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
      this.refreshTimer = null;
    }
  }

  private async refreshTokensProactively() {
    const state = store.getState();
    const { user, refreshToken, isAuthenticated } = state.auth;

    if (!isAuthenticated || !user || !refreshToken) {
      this.stopTokenRefresh();
      return;
    }

    try {
      console.log('Proactively refreshing tokens...');
      
      const result = await store.dispatch(refreshTokens({
        email: user.email,
        refreshToken,
      }));

      if (refreshTokens.fulfilled.match(result)) {
        console.log('Tokens refreshed successfully');
        this.retryCount = 0; // Reset retry count on success
        
        // Restart the timer for the next refresh
        this.startTokenRefresh();
      } else {
        console.error('Token refresh failed:', result.payload);
        
        // If refresh fails with 401, clear tokens and stop service
        if (result.payload === 'Token refresh failed' || (typeof result.payload === 'string' && result.payload.includes('401'))) {
          console.log('Refresh token invalid (401), clearing tokens and stopping service');
          this.forceLogout();
          return;
        }
        
        this.handleRefreshFailure();
      }
    } catch (error) {
      console.error('Error during token refresh:', error);
      this.handleRefreshFailure();
    }
  }

  private async handleRefreshFailure() {
    this.retryCount++;
    
    if (this.retryCount <= this.MAX_RETRY_ATTEMPTS) {
      console.log(`Retrying token refresh (attempt ${this.retryCount}/${this.MAX_RETRY_ATTEMPTS})...`);
      
      // Wait 5 seconds before retry
      setTimeout(() => {
        this.refreshTokensProactively();
      }, 5000);
    } else {
      console.error('Max retry attempts reached, logging out user');
      this.forceLogout();
    }
  }

  private async forceLogout() {
    const state = store.getState();
    const { accessToken } = state.auth;
    
    if (accessToken) {
      try {
        await store.dispatch(logout(accessToken));
      } catch (error) {
        console.error('Error during force logout:', error);
      }
    }
    
    this.stopTokenRefresh();
    
    // Redirect to login page
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  }

  // Method to manually refresh tokens (for failed API calls)
  async refreshTokensManually(): Promise<boolean> {
    const state = store.getState();
    const { user, refreshToken, isAuthenticated } = state.auth;

    if (!isAuthenticated || !user || !refreshToken) {
      return false;
    }

    try {
      const result = await store.dispatch(refreshTokens({
        email: user.email,
        refreshToken,
      }));

      if (refreshTokens.fulfilled.match(result)) {
        console.log('Manual token refresh successful');
        return true;
      } else {
        console.error('Manual token refresh failed:', result.payload);
        
        // If refresh fails with 401, clear tokens and stop service
        if (result.payload === 'Token refresh failed' || (typeof result.payload === 'string' && result.payload.includes('401'))) {
          console.log('Manual refresh token invalid (401), clearing tokens and stopping service');
          this.forceLogout();
          return false;
        }
        
        return false;
      }
    } catch (error) {
      console.error('Error during manual token refresh:', error);
      return false;
    }
  }

  // Method to check if tokens are about to expire
  isTokenExpiringSoon(): boolean {
    const state = store.getState();
    const { accessToken } = state.auth;
    
    if (!accessToken) return true;
    
    try {
      // Decode JWT to check expiration
      const payload = JSON.parse(atob(accessToken.split('.')[1]));
      const expirationTime = payload.exp * 1000; // Convert to milliseconds
      const currentTime = Date.now();
      const timeUntilExpiry = expirationTime - currentTime;
      
      // Return true if token expires in less than 2 minutes
      return timeUntilExpiry < 2 * 60 * 1000;
    } catch (error) {
      console.error('Error decoding JWT:', error);
      return true; // Assume expired if we can't decode
    }
  }
}

export const tokenRefreshService = new TokenRefreshService();
