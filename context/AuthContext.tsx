import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import * as SecureStore from "expo-secure-store";

import {
    apiLogin,
    apiLogout,
    apiMe,
    apiRegister,
    type User,
} from "../api";

type AuthContextType = {
  user: User | null;
  token: string | null;
  ready: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

const TOKEN_KEY = "student_learning_portal_token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  // Restore the existing login session when the app starts.
  useEffect(() => {
    async function restoreSession() {
      try {
        const savedToken = await SecureStore.getItemAsync(TOKEN_KEY);

        if (savedToken) {
          const response = await apiMe(savedToken);

          setToken(savedToken);
          setUser(response.data);
        }
      } catch {
        await SecureStore.deleteItemAsync(TOKEN_KEY);
        setToken(null);
        setUser(null);
      } finally {
        setReady(true);
      }
    }

    restoreSession();
  }, []);

  async function login(email: string, password: string) {
    const response = await apiLogin(email.trim(), password);

    await SecureStore.setItemAsync(
      TOKEN_KEY,
      response.data.token
    );

    setToken(response.data.token);
    setUser(response.data.user);
  }

  async function register(
    name: string,
    email: string,
    password: string
  ) {
    const response = await apiRegister(
      name.trim(),
      email.trim(),
      password
    );

    await SecureStore.setItemAsync(
      TOKEN_KEY,
      response.data.token
    );

    setToken(response.data.token);
    setUser(response.data.user);
  }

  async function logout() {
    try {
      if (token) {
        await apiLogout(token);
      }
    } finally {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
      setToken(null);
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        ready,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider."
    );
  }

  return context;
}
