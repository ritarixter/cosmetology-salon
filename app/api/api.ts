type HttpMethod = "GET" | "POST" | "PATCH" | "DELETE";

interface ApiEnvelope<T> {
  data: T;
}

interface ApiErrorPayload {
  statusCode: number;
  message: string;
  details?: string[];
  path?: string;
  timestamp?: string;
  requestId?: string;
}

interface ApiErrorResponse {
  error: ApiErrorPayload;
}

export class ApiClientError extends Error {
  readonly statusCode: number;
  readonly details?: string[];
  readonly requestId?: string;

  constructor(payload: ApiErrorPayload) {
    super(payload.message || "Request failed");
    this.name = "ApiClientError";
    this.statusCode = payload.statusCode;
    this.details = payload.details;
    this.requestId = payload.requestId;
  }
}

export type Role = "USER" | "ADMIN";
export type UserStatus = "ACTIVE" | "BLOCKED";

export interface UserProfile {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  role: Role;
  status: UserStatus;
  isEmailVerified: boolean;
  emailVerifiedAt?: string | null;
  lastLoginAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  accessTokenExpiresIn: number;
  user: UserProfile;
}

export interface MessageResponse {
  message: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  passwordConfirmation: string;
  firstName?: string;
  lastName?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RefreshRequest {
  refreshToken?: string;
}

export interface EmailRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
  passwordConfirmation: string;
}

export interface VerifyEmailRequest {
  token: string;
}

const API_BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, "") ||
  "/api/v1";

function withBase(path: string): string {
  return `${API_BASE_URL}/${path.replace(/^\/+/, "")}`;
}

async function parseError(response: Response): Promise<ApiErrorPayload> {
  const fallback: ApiErrorPayload = {
    statusCode: response.status,
    message: response.statusText || "Request failed",
  };

  try {
    const json = (await response.json()) as ApiErrorResponse;
    return json?.error
      ? {
          statusCode: json.error.statusCode ?? response.status,
          message: json.error.message || fallback.message,
          details: json.error.details,
          path: json.error.path,
          timestamp: json.error.timestamp,
          requestId: json.error.requestId,
        }
      : fallback;
  } catch {
    return fallback;
  }
}

async function request<T>(
  method: HttpMethod,
  path: string,
  options?: {
    body?: unknown;
    accessToken?: string;
  },
): Promise<T> {
  const headers = new Headers({
    Accept: "application/json",
  });

  if (options?.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (options?.accessToken) {
    headers.set("Authorization", `Bearer ${options.accessToken}`);
  }

  const response = await fetch(withBase(path), {
    method,
    headers,
    credentials: "include",
    body:
      options?.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    throw new ApiClientError(await parseError(response));
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const json = (await response.json()) as ApiEnvelope<T>;
  return json.data;
}

export const authApi = {
  register(payload: RegisterRequest) {
    return request<UserProfile>("POST", "/auth/register", { body: payload });
  },

  login(payload: LoginRequest) {
    return request<AuthTokens>("POST", "/auth/login", { body: payload });
  },

  refresh(payload?: RefreshRequest) {
    return request<AuthTokens>("POST", "/auth/refresh", {
      body: payload ?? {},
    });
  },

  logout(payload?: RefreshRequest) {
    return request<void>("POST", "/auth/logout", { body: payload ?? {} });
  },

  forgotPassword(payload: EmailRequest) {
    return request<MessageResponse>("POST", "/auth/forgot-password", {
      body: payload,
    });
  },

  resetPassword(payload: ResetPasswordRequest) {
    return request<MessageResponse>("POST", "/auth/reset-password", {
      body: payload,
    });
  },

  resendVerification(payload: EmailRequest) {
    return request<MessageResponse>("POST", "/auth/resend-verification", {
      body: payload,
    });
  },

  verifyEmail(payload: VerifyEmailRequest) {
    return request<MessageResponse>("POST", "/auth/verify-email", {
      body: payload,
    });
  },
};

export const usersApi = {
  getMe(accessToken: string) {
    return request<UserProfile>("GET", "/users/me", { accessToken });
  },
};
