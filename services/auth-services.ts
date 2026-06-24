// src/services/auth.service.ts
import { api } from "@/lib/api-handler/api";
import type {
  RegisterRequest,
  LoginRequest,
  LoginResponse,
  GenericResponse,
  User,
  UserResponse,
} from "@/types/auth";

class AuthService {
  private readonly TOKEN_KEY = "auth_token";
  private readonly USER_KEY = "user_data";

  // =========================
  // AUTH
  // =========================

  async register(data: RegisterRequest): Promise<GenericResponse> {
    return api.post<GenericResponse>("/api/auth/register", data);
  }

  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>("/api/auth/login", data);

    console.log("Login response:", response);

    if (response.token) {
      // Store token in localStorage
      this.setToken(response.token);
      
      // Set cookie for middleware
      this.setAuthCookie(response.token);
      
      console.log("Token stored");
    }

    return response;
  }

  async logout(): Promise<void> {
    this.removeToken();
    this.removeUser();
    this.clearAuthCookie();
  }

  // =========================
  // USER
  // =========================

  async getCurrentUser(): Promise<User | null> {
    try {
      const response = await api.get<UserResponse>("/api/users/me");
      return response.data.user;
    } catch {
      return null;
    }
  }

  async updateName(name: string): Promise<UserResponse> {
    return api.put<UserResponse>("/api/users/name", { name });
  }

  // =========================
  // COOKIE MANAGEMENT (for middleware)
  // =========================

  private setAuthCookie(token: string): void {
    if (typeof window !== "undefined") {
      const expires = new Date();
      expires.setDate(expires.getDate() + 7);
      document.cookie = `auth_token=${token}; path=/; expires=${expires.toUTCString()}; SameSite=Lax`;
    }
  }

  private clearAuthCookie(): void {
    if (typeof window !== "undefined") {
      document.cookie = "auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }
  }

  // =========================
  // TOKEN MANAGEMENT
  // =========================

  setToken(token: string): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(this.TOKEN_KEY, token);
    }
  }

  getToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem(this.TOKEN_KEY);
    }
    return null;
  }

  removeToken(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(this.TOKEN_KEY);
    }
  }

  // =========================
  // USER MANAGEMENT
  // =========================

  setUser(user: User): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    }
  }

  getUser(): User | null {
    if (typeof window !== "undefined") {
      const userData = localStorage.getItem(this.USER_KEY);
      if (userData) {
        try {
          return JSON.parse(userData);
        } catch {
          return null;
        }
      }
    }
    return null;
  }

  removeUser(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(this.USER_KEY);
    }
  }

  // =========================
  // SESSION
  // =========================

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}

export const authService = new AuthService();