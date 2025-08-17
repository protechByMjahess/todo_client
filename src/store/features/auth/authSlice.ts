import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

// Async thunk for email verification
export const verifyEmail = createAsyncThunk(
  'auth/verifyEmail',
  async ({ email, verificationCode }: { email: string; verificationCode: string }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/auth/verify-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, verificationCode }),
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.error || 'Verification failed');
      }

      return data;
    } catch (error) {
      return rejectWithValue('Network error');
    }
  }
);

// Async thunk for loading tokens from AsyncStorage
export const loadTokensFromStorage = createAsyncThunk(
  'auth/loadTokensFromStorage',
  async (_, { rejectWithValue }) => {
    try {
      const refreshToken = await AsyncStorage.getItem('refreshToken');
      const accessToken = await AsyncStorage.getItem('accessToken');
      const userData = await AsyncStorage.getItem('user');
      
      if (refreshToken && accessToken && userData) {
        return {
          refreshToken,
          accessToken,
          user: JSON.parse(userData),
        };
      }
      
      return rejectWithValue('No tokens found');
    } catch (error) {
      return rejectWithValue('Failed to load tokens');
    }
  }
);

// Async thunk for login
export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.error || 'Login failed');
      }

      return data;
    } catch (error) {
      return rejectWithValue('Network error');
    }
  }
);

// Async thunk for refreshing tokens
export const refreshTokens = createAsyncThunk(
  'auth/refreshTokens',
  async ({ email, refreshToken }: { email: string; refreshToken: string }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/auth/refresh-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, refreshToken }),
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.error || 'Token refresh failed');
      }

      return data;
    } catch (error) {
      return rejectWithValue('Network error during token refresh');
    }
  }
);

// Async thunk for logout
export const logout = createAsyncThunk(
  'auth/logout',
  async (accessToken: string, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ accessToken }),
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.error || 'Logout failed');
      }

      // Clear tokens from AsyncStorage
      await AsyncStorage.removeItem('refreshToken');
      await AsyncStorage.removeItem('accessToken');
      await AsyncStorage.removeItem('user');

      return data;
    } catch (error) {
      // Even if the API call fails, clear local tokens
      await AsyncStorage.removeItem('refreshToken');
      await AsyncStorage.removeItem('accessToken');
      await AsyncStorage.removeItem('user');
      
      return rejectWithValue('Network error during logout');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuth: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Verify Email
      .addCase(verifyEmail.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyEmail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.error = null;
        
        // Store refreshToken in AsyncStorage
        AsyncStorage.setItem('refreshToken', action.payload.refreshToken);
        AsyncStorage.setItem('accessToken', action.payload.accessToken);
        AsyncStorage.setItem('user', JSON.stringify(action.payload.user));
      })
      .addCase(verifyEmail.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Login
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.error = null;
        
        // Store tokens in AsyncStorage
        AsyncStorage.setItem('refreshToken', action.payload.refreshToken);
        AsyncStorage.setItem('accessToken', action.payload.accessToken);
        AsyncStorage.setItem('user', JSON.stringify(action.payload.user));
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Refresh Tokens
      .addCase(refreshTokens.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(refreshTokens.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.error = null;
        
        // Update tokens in AsyncStorage
        AsyncStorage.setItem('refreshToken', action.payload.refreshToken);
        AsyncStorage.setItem('accessToken', action.payload.accessToken);
        AsyncStorage.setItem('user', JSON.stringify(action.payload.user));
      })
      .addCase(refreshTokens.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.error = action.payload as string;
      })
      // Load Tokens from Storage
      .addCase(loadTokensFromStorage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loadTokensFromStorage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
      })
      .addCase(loadTokensFromStorage.rejected, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
      })
      // Logout
      .addCase(logout.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.error = null;
      })
      .addCase(logout.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.error = action.payload as string;
      });
  },
});

export const { clearAuth, setError, clearError } = authSlice.actions;
export default authSlice.reducer;
