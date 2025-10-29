"use client";

import React, { createContext, useState, useContext, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (userData: User) => void;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
  hasRole: (role: string) => boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const loadUserFromCookie = async () => {
      const token = Cookies.get("token");
      if (token) {
        try {
          // In a real application, you would verify this token with your backend
          // For now, we'll assume the token implies authentication and try to decode it
          // or fetch user data from a /me endpoint.
          // For simplicity, we'll just set a dummy user or decode if possible.
          // A more robust solution would involve a backend call to /api/me
          // to get the full user object including roles and permissions.

          // Example: If token contains user data (e.g., JWT payload)
          // const decodedUser = jwt_decode(token); // You'd need a library like jwt-decode
          // For now, we'll rely on the login response to set the user.
          // If the page reloads, we'd need a /me endpoint.

          // For the purpose of this task, we'll assume the user is authenticated
          // if a token exists, but the full user object will only be available
          // after a fresh login or a /me API call.
          setIsAuthenticated(true);
          // setLoading(false); // Set loading to false here if not fetching /me
        } catch (error) {
          console.error("Error loading user from cookie:", error);
          Cookies.remove("token");
          setIsAuthenticated(false);
        }
      }
      setLoading(false);
    };
    loadUserFromCookie();
  }, []);

  const login = (userData: User) => {
    setUser(userData);
    setIsAuthenticated(true);
    // The token is set by the backend as an HTTP-only cookie, so no need to set it here.
  };

  const logout = async () => {
    // Call backend logout endpoint to clear HTTP-only cookie
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout API call failed:", error);
    }
    setUser(null);
    setIsAuthenticated(false);
    Cookies.remove("token"); // Ensure client-side cookie is also removed if any
    router.push("/login");
  };

  const hasPermission = (permission: string): boolean => {
    return user?.permissions?.includes(permission) || false;
  };

  const hasRole = (role: string): boolean => {
    return user?.role === role;
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, hasPermission, hasRole, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
