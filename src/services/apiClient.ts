import axios from 'axios';
export const apiClient = axios.create({
  baseURL: 'https://api.tapzacare.example/v1',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});
apiClient.interceptors.response.use(
  r => r,
  error =>
    Promise.reject(
      new Error(
        error?.response?.data?.message ||
          error?.message ||
          'Network request failed',
      ),
    ),
);
