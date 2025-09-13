"use client";

import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import React, { createContext, useState, useEffect, ReactNode } from "react";

type User = {
  id: string;
  email: string;
  role: "admin" | "user";
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (emailOrCode: string, password?: string) => Promise<void>;
  signup: (email: string) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

const ADMIN_CODE = "FTO-ADMIN";
const ADMIN_EMAILS = ["admin@example.com", "office@finethreadoverseas.com"];
const ADMIN_PASSWORD = "FTO-Admin-Pass";
const USER_PASSWORD = "password";


export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (emailOrCode: string, password?: string) => {
    setLoading(true);
    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    let role: "admin" | "user" = "user";
    let email = emailOrCode;
    let isAuthenticated = false;

    const isLoginCode = emailOrCode === ADMIN_CODE;
    const isAdminEmail = ADMIN_EMAILS.includes(emailOrCode.toLowerCase());

    if (isLoginCode || isAdminEmail) {
        role = "admin";
        if (password === ADMIN_PASSWORD) {
            isAuthenticated = true;
            email = isLoginCode ? "admin@internal" : emailOrCode;
        }
    } else {
        role = "user";
        if (password === USER_PASSWORD) {
            isAuthenticated = true;
        }
    }

    if (!isAuthenticated) {
        setLoading(false);
        toast({
            title: "Login Failed",
            description: "Invalid credentials. Please check your details and try again.",
            variant: "destructive"
        });
        return;
    }
    
    const newUser: User = { id: Date.now().toString(), email, role };

    localStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);
    setLoading(false);
    toast({
      title: "Login Successful",
      description: `Welcome back!`,
    });
    if (role === 'admin') {
      router.push("/admin");
    } else {
      router.push("/");
    }
  };
  
  const signup = async (email: string) => {
    setLoading(true);
    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    // For this mock, signup is always successful for a non-admin email
    if (ADMIN_EMAILS.includes(email.toLowerCase())) {
        setLoading(false);
        toast({
            title: "Signup Failed",
            description: "This email is reserved for an admin account.",
            variant: "destructive",
        });
        return;
    }

    const newUser: User = { id: Date.now().toString(), email, role: 'user' };
    
    localStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);
    setLoading(false);
    toast({
      title: "Signup Successful",
      description: `Welcome, ${email}!`,
    });
    router.push("/");
  }

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
    router.push("/login");
  };

  const value = { user, loading, login, signup, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
