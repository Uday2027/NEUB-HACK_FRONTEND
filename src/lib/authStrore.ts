import { create } from "zustand";
import { apiClient } from "./apiClient";

interface AuthState {
  user: any | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;

  login: (credentials: any) => Promise<void>;
  logout: () => void;
  setUser: (user: any) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,

  login: async (credentials: any) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient.post("/auth/login", credentials);
      if (response.data?.token) {
        apiClient.setToken(response.data.token);
        set({
          token: response.data.token,
          user: response.data.user,
          isLoading: false,
        });
      }
    } catch (error: any) {
      set({
        error: error.message,
        isLoading: false,
      });
      throw error;
    }
  },

  logout: () => {
    set({ user: null, token: null });
    localStorage.removeItem("authToken");
  },

  setUser: (user: any) => {
    set({ user });
  },
}));
