"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";

interface JWTPayload {
  exp: number;
  [key: string]: any;
}

interface AuthContextType {
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const router = useRouter();

  // Load token from localStorage
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      const decoded: JWTPayload = jwtDecode(savedToken);
      if (decoded.exp * 1000 > Date.now()) {
        setToken(savedToken);
      } else {
        localStorage.removeItem("token");
        router.replace("/login");
      }
    } else {
      router.replace("/login");
    }
  }, []);

  // Auto logout when token expires
  useEffect(() => {
    if (!token) return;
    const decoded: JWTPayload = jwtDecode(token);
    const remainingTime = decoded.exp * 1000 - Date.now();

    const timeout = setTimeout(() => {
      logout(true);
    }, remainingTime);

    return () => clearTimeout(timeout);
  }, [token]);

  const login = (token: string) => {
    localStorage.setItem("token", token);
    setToken(token);
    router.replace("/dashboard");
  };

  const logout = (expired = false) => {
    localStorage.removeItem("token");
    setToken(null);
    if (expired) alert("Session expired. Please log in again.");
    router.replace("/login");
  };

  return (
    <AuthContext.Provider
      value={{ token, login, logout, isAuthenticated: !!token }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
};
