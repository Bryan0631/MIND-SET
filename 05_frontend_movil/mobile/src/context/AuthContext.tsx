import React, { createContext, useContext, useEffect, useState } from "react";
import { User } from "../types";
import { Storage } from "../services/storage";
import { Api } from "../services/api";

type AuthContextType = {
  user?: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  register?: (user: User) => Promise<{ success: boolean; message?: string }>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => ({ success: false, message: "Not implemented" }),
  logout: async () => {}
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const s = await Storage.getItem("user");
      setUser(s ? JSON.parse(s) : null);
      setLoading(false);
    })();
  }, []);

  const login = async (email: string, password: string) => {
    const res = await Api.login(email, password);
    if (res.success) {
      await Storage.setItem("user", JSON.stringify(res.data));
      setUser(res.data);
      return { success: true };
    } else {
      return { success: false, message: res.message };
    }
  };

  const logout = async () => {
    await Storage.removeItem("user");
    setUser(null);
  };

  const register = async (userData: User) => {
    const res = await Api.register(userData);
    return res;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export const useAuthContext = useAuth;
