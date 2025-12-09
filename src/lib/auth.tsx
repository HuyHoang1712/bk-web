"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type UserRole = "student" | "tutor" | "coordinator" | "admin";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextValue {
  user: AuthUser | null;
  loginWithSSO: (role?: UserRole) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("tutor_auth");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        window.localStorage.removeItem("tutor_auth");
      }
    }
  }, []);

  async function loginWithSSO(role: UserRole = "student") {
    const mockUser: AuthUser = {
      id: "2311041",
      name: "Huỳnh Huy Hoàng",
      email: "2311041@hcmut.edu.vn",
      role
    };
    if (typeof window !== "undefined") {
      window.localStorage.setItem("tutor_auth", JSON.stringify(mockUser));
    }
    setUser(mockUser);
  }

  function logout() {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("tutor_auth");
    }
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loginWithSSO, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
