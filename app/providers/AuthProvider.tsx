import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  ApiClientError,
  authApi,
  type LoginRequest,
  type RegisterRequest,
  type ResetPasswordRequest,
  type UserProfile,
  usersApi,
} from "~/api/api";

type AuthStatus = "loading" | "authenticated" | "guest";

interface AuthContextValue {
  status: AuthStatus;
  isAuthenticated: boolean;
  user: UserProfile | null;
  accessToken: string | null;
  login: (
    payload: LoginRequest,
    options?: { rememberMe?: boolean },
  ) => Promise<void>;
  register: (payload: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  forgotPassword: (email: string) => Promise<string>;
  resetPassword: (payload: ResetPasswordRequest) => Promise<string>;
  resendVerification: (email: string) => Promise<string>;
  verifyEmail: (token: string) => Promise<string>;
  formatApiError: (error: unknown) => { title: string; message?: string };
}

const STORAGE_TOKEN_KEY = "cosmetology-salon.accessToken";
const STORAGE_EXPIRES_KEY = "cosmetology-salon.accessTokenExpiresAt";

const AuthContext = createContext<AuthContextValue | null>(null);

function splitName(fullName: string): {
  firstName?: string;
  lastName?: string;
} {
  const cleaned = fullName.trim().replace(/\s+/g, " ");
  if (!cleaned) return {};

  const parts = cleaned.split(" ");
  if (parts.length === 1) return { firstName: parts[0] };

  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(" "),
  };
}

function saveToken(accessToken: string, expiresIn: number): void {
  saveTokenWithStrategy(accessToken, expiresIn, true);
}

function saveTokenWithStrategy(
  accessToken: string,
  expiresIn: number,
  rememberMe: boolean,
): void {
  const expiresAt = Date.now() + expiresIn * 1000;
  const preferred = rememberMe ? localStorage : sessionStorage;
  const secondary = rememberMe ? sessionStorage : localStorage;

  preferred.setItem(STORAGE_TOKEN_KEY, accessToken);
  preferred.setItem(STORAGE_EXPIRES_KEY, String(expiresAt));

  secondary.removeItem(STORAGE_TOKEN_KEY);
  secondary.removeItem(STORAGE_EXPIRES_KEY);
}

function clearToken(): void {
  localStorage.removeItem(STORAGE_TOKEN_KEY);
  localStorage.removeItem(STORAGE_EXPIRES_KEY);
  sessionStorage.removeItem(STORAGE_TOKEN_KEY);
  sessionStorage.removeItem(STORAGE_EXPIRES_KEY);
}

function readToken(): string | null {
  const storages: Storage[] = [localStorage, sessionStorage];

  for (const store of storages) {
    const token = store.getItem(STORAGE_TOKEN_KEY);
    const expiresRaw = store.getItem(STORAGE_EXPIRES_KEY);
    if (!token || !expiresRaw) continue;

    const expiresAt = Number(expiresRaw);
    if (!Number.isFinite(expiresAt) || Date.now() >= expiresAt) {
      store.removeItem(STORAGE_TOKEN_KEY);
      store.removeItem(STORAGE_EXPIRES_KEY);
      continue;
    }

    return token;
  }

  return null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);

  const loadMe = useCallback(async (token: string): Promise<void> => {
    const me = await usersApi.getMe(token);
    setAccessToken(token);
    setUser(me);
    setStatus("authenticated");
  }, []);

  useEffect(() => {
    const boot = async () => {
      const token = readToken();

      if (token) {
        try {
          await loadMe(token);
          return;
        } catch {
          clearToken();
        }
      }

      try {
        const refreshed = await authApi.refresh();
        saveToken(refreshed.accessToken, refreshed.accessTokenExpiresIn);
        setAccessToken(refreshed.accessToken);
        setUser(refreshed.user);
        setStatus("authenticated");
      } catch {
        setStatus("guest");
      }
    };

    void boot();
  }, [loadMe]);

  const login = useCallback(
    async (payload: LoginRequest, options?: { rememberMe?: boolean }) => {
      const result = await authApi.login(payload);
      saveTokenWithStrategy(
        result.accessToken,
        result.accessTokenExpiresIn,
        options?.rememberMe ?? true,
      );
      setAccessToken(result.accessToken);
      setUser(result.user);
      setStatus("authenticated");
    },
    [],
  );

  const register = useCallback(async (payload: RegisterRequest) => {
    await authApi.register(payload);
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      clearToken();
      setAccessToken(null);
      setUser(null);
      setStatus("guest");
    }
  }, []);

  const forgotPassword = useCallback(async (email: string): Promise<string> => {
    const result = await authApi.forgotPassword({ email });
    return result.message;
  }, []);

  const resetPassword = useCallback(
    async (payload: ResetPasswordRequest): Promise<string> => {
      const result = await authApi.resetPassword(payload);
      return result.message;
    },
    [],
  );

  const resendVerification = useCallback(
    async (email: string): Promise<string> => {
      const result = await authApi.resendVerification({ email });
      return result.message;
    },
    [],
  );

  const verifyEmail = useCallback(async (token: string): Promise<string> => {
    const result = await authApi.verifyEmail({ token });
    return result.message;
  }, []);

  const formatApiError = useCallback((error: unknown) => {
    if (error instanceof ApiClientError) {
      return {
        title: error.message,
        message: error.details?.join(" "),
      };
    }

    if (error instanceof Error) {
      return { title: "Request failed", message: error.message };
    }

    return { title: "Request failed", message: "Unexpected error" };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      isAuthenticated: status === "authenticated",
      user,
      accessToken,
      login,
      register,
      logout,
      forgotPassword,
      resetPassword,
      resendVerification,
      verifyEmail,
      formatApiError,
    }),
    [
      status,
      user,
      accessToken,
      login,
      register,
      logout,
      forgotPassword,
      resetPassword,
      resendVerification,
      verifyEmail,
      formatApiError,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}

export { splitName };
