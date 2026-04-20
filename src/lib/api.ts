import axios from "axios";
import { useAuthStore } from "@/store/authStore";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
});

// Request Interceptor: Attach Token
api.interceptors.request.use(
  (config) => {
    const { accessToken } = useAuthStore.getState();
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle 401/403
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      const { logout } = useAuthStore.getState();
      
      // Clear local auth state
      logout();

      // Only redirect on the client side
      if (typeof window !== "undefined") {
        // Prevent infinite loop if already on login page
        if (!window.location.pathname.includes("/auth/login")) {
          window.location.href = "/auth/login?expired=true";
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
