import { tokenRefreshService } from './tokenRefreshService';

class HttpInterceptor {
  private isRefreshing = false;
  private failedQueue: Array<{
    resolve: (value: any) => void;
    reject: (reason: any) => void;
  }> = [];

  private processQueue(error: any, token: string | null = null) {
    this.failedQueue.forEach(({ resolve, reject }) => {
      if (error) {
        reject(error);
      } else {
        resolve(token);
      }
    });
    
    this.failedQueue = [];
  }

  async interceptRequest(config: RequestInit): Promise<RequestInit> {
    // Add any request interceptors here if needed
    return config;
  }

  async interceptResponse(response: Response, originalRequest: RequestInit): Promise<Response> {
    // If response is 401 (Unauthorized), try to refresh token
    if (response.status === 401) {
      return this.handleUnauthorizedResponse(response, originalRequest);
    }
    
    return response;
  }

  private async handleUnauthorizedResponse(response: Response, originalRequest: RequestInit): Promise<Response> {
    // If we're already refreshing, queue this request
    if (this.isRefreshing) {
      return new Promise((resolve, reject) => {
        this.failedQueue.push({ resolve, reject });
      }).then(() => {
        // Retry the original request with new token
        return this.retryRequest(originalRequest);
      });
    }

    this.isRefreshing = true;

    try {
      // Try to refresh tokens
      const refreshSuccess = await tokenRefreshService.refreshTokensManually();
      
      if (refreshSuccess) {
        this.processQueue(null, 'token_refreshed');
        
        // Retry the original request with new token
        return this.retryRequest(originalRequest);
      } else {
        this.processQueue(new Error('Token refresh failed'), null);
        throw new Error('Token refresh failed');
      }
    } catch (error) {
      this.processQueue(error, null);
      throw error;
    } finally {
      this.isRefreshing = false;
    }
  }

  private async retryRequest(originalRequest: RequestInit): Promise<Response> {
    // Get the fresh access token
    const state = (window as any).__REDUX_STORE__?.getState();
    const accessToken = state?.auth?.accessToken;
    
    if (!accessToken) {
      throw new Error('No access token available');
    }

    // Clone the original request and add the new token
    const newRequest = { ...originalRequest };
    
    if (newRequest.headers) {
      newRequest.headers = {
        ...newRequest.headers,
        'Authorization': `Bearer ${accessToken}`,
      };
    } else {
      newRequest.headers = {
        'Authorization': `Bearer ${accessToken}`,
      };
    }

    // Retry the request
    return fetch(originalRequest.url as string, newRequest);
  }

  // Method to create an authenticated fetch function
  createAuthenticatedFetch() {
    return async (url: string, options: RequestInit = {}) => {
      // Add authorization header if token exists
      const state = (window as any).__REDUX_STORE__?.getState();
      const accessToken = state?.auth?.accessToken;
      
      if (accessToken) {
        options.headers = {
          ...options.headers,
          'Authorization': `Bearer ${accessToken}`,
        };
      }

      // Intercept request
      const interceptedOptions = await this.interceptRequest(options);
      
      try {
        // Make the request
        const response = await fetch(url, interceptedOptions);
        
        // Intercept response
        return await this.interceptResponse(response, interceptedOptions);
      } catch (error) {
        // If it's a network error, check if token is expiring soon
        if (tokenRefreshService.isTokenExpiringSoon()) {
          console.log('Token expiring soon, attempting refresh...');
          await tokenRefreshService.refreshTokensManually();
        }
        throw error;
      }
    };
  }
}

export const httpInterceptor = new HttpInterceptor();
export const authenticatedFetch = httpInterceptor.createAuthenticatedFetch();
