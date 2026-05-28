import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach token if it exists in local storage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Global error logging & handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If token is expired or invalid, sign out the user
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      // Dispatch custom sign-out event if we want listeners to know
      window.dispatchEvent(new Event('auth-logout'));
    }
    
    // Normalize and return standard error structures
    const message = error.response?.data?.message || 'Something went wrong. Please try again.';
    return Promise.reject({ ...error, message });
  }
);

export default api;
