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

  // =========================
  // AUTH
  // =========================

  async register(
    data: RegisterRequest
  ): Promise<GenericResponse> {
    return api.post<GenericResponse>(
      "/api/auth/register",
      data
    );
  }

  async login(
    data: LoginRequest
  ): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>(
      "/api/auth/login",
      data
    );

    if (response.token) {
      this.setToken(response.token);
    }

    return response;
  }

  async logout(): Promise<void> {
    this.removeToken();
  }

  // =========================
  // USER
  // =========================

  async getCurrentUser(): Promise<User | null> {
    try {
      const response = await api.get<UserResponse>(
        "/api/users/me"
      );

      return response.data.user;
    } catch {
      return null;
    }
  }

  async updateName(
    name: string
  ): Promise<UserResponse> {
    return api.put<UserResponse>(
      "/api/users/name",
      { name }
    );
  }

  // =========================
  // TOKEN MANAGEMENT
  // =========================

  setToken(token: string): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(
        this.TOKEN_KEY,
        token
      );
    }
  }

  getToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem(
        this.TOKEN_KEY
      );
    }

    return null;
  }

  removeToken(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(
        this.TOKEN_KEY
      );
    }
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}

export const authService = new AuthService();
