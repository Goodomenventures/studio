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
  signup: (email: string, password?: string) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

const ADMIN_CODE = process.env.NEXT_PUBLIC_ADMIN_CODE || "FTO-ADMIN";
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "FTO-Admin-Pass";
const ADMIN_EMAILS = ["admin@example.com", "office@finethreadoverseas.com"];
const MOCK_USER_PASSWORD = "password";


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
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call

    let role: "admin" | "user" = "user";
    let email = emailOrCode;

    const isLoginCode = emailOrCode === ADMIN_CODE;
    const isAdminEmail = ADMIN_EMAILS.includes(emailOrCode.toLowerCase());

    if(isLoginCode || isAdminEmail) {
        if(password !== ADMIN_PASSWORD) {
            setLoading(false);
            toast({ title: "Login Failed", description: "Incorrect password for admin.", variant: "destructive"});
            return;
        }
        role = "admin";
        email = isLoginCode ? "admin@internal" : emailOrCode;
    } else {
        // For regular users, we'll check against a generic password since we don't have a user database.
        // In a real app, you would fetch the user's stored password hash and compare.
        if (password !== MOCK_USER_PASSWORD) {
            setLoading(false);
            toast({ title: "Login Failed", description: "Incorrect password.", variant: "destructive"});
            return;
        }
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
  
  const signup = async (email: string, password?: string) => {
    setLoading(true);
    // In a real app, you would store the user's email and a hashed version of the password.
    // Here we just simulate a successful signup.
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (ADMIN_EMAILS.includes(email.toLowerCase())) {
        setLoading(false);
        toast({
            title: "Signup Failed",
            description: "This email is reserved for administrators.",
            variant: "destructive",
        });
        return;
    }
    
    console.log(`[MOCK] New user signed up: ${email} with password: ${password}`);

    setLoading(false);
    toast({
      title: "Signup Successful",
      description: `Welcome, ${email}! Please log in with your new account. Your password is 'password'.`,
    });
    router.push(`/login?email=${encodeURIComponent(email)}`);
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
