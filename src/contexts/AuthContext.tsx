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
  login: (email: string) => Promise<void>;
  signup: (email: string) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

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

  const login = async (email: string) => {
    setLoading(true);
    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const role = email.toLowerCase() === "admin@example.com" ? "admin" : "user";
    const newUser: User = { id: Date.now().toString(), email, role };

    localStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);
    setLoading(false);
    toast({
      title: "Login Successful",
      description: `Welcome back, ${email}!`,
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
    if (email.toLowerCase() === "admin@example.com") {
        setLoading(false);
        toast({
            title: "Signup Failed",
            description: "This email is reserved.",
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
