import axios from "axios";
import { useAuthStore } from "@/store/auth-store";
import { deleteAuthCookie } from "@/actions/auth-actions";
import { toast } from "sonner";

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000/api";

const api = axios.create({
  baseURL: apiBaseUrl.endsWith("/") ? apiBaseUrl : `${apiBaseUrl}/`,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    if (response.status === 200 || response.status === 201) {
      return response.data;
    }
    return response;
  },
  async (error) => {
    if (typeof window !== "undefined") {
      const status = error.response?.status;
      if (status === 401 || status === 419) {
        useAuthStore.getState().logout();
        await deleteAuthCookie();
        window.dispatchEvent(new Event("auth:unauthorized"));
      } else if (status === 403) {
        toast.error("You are not authorized to access this resource.");
      }
    }
    return Promise.reject(error);
  },
);

export { api };
