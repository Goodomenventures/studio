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
  sendOtp: (emailOrCode: string) => Promise<boolean>;
  loginWithOtp: (emailOrCode: string, otp: string) => Promise<void>;
  signup: (email: string) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

const ADMIN_CODE = "FTO-ADMIN";
const ADMIN_EMAILS = ["admin@example.com", "office@finethreadoverseas.com"];

// This will store the generated OTP in memory. In a real app, this would be stored in a secure, temporary location (like Redis).
let otpStore: { [key: string]: { otp: string; expires: number } } = {};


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

  const sendOtp = async (emailOrCode: string): Promise<boolean> => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call

    // In a real app, you would have a list of registered users.
    // For this mock, we allow OTP for any non-admin email, or for valid admin identifiers.
    const isLoginCode = emailOrCode === ADMIN_CODE;
    const isAdminEmail = ADMIN_EMAILS.includes(emailOrCode.toLowerCase());

    // Basic validation
    if (!emailOrCode) {
        toast({ title: "Error", description: "Please provide an email or admin code.", variant: "destructive"});
        setLoading(false);
        return false;
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = Date.now() + 10 * 60 * 1000; // 10 minutes

    otpStore[emailOrCode.toLowerCase()] = { otp, expires: expiry };

    console.log(`[MOCK] OTP for ${emailOrCode} is: ${otp}`);
    toast({
        variant: "default",
        title: `Your Simulated OTP is: ${otp}`,
        description: `This is for demonstration purposes. OTP for ${emailOrCode}.`,
        duration: 10000,
    });
    
    setLoading(false);
    return true;
  };

  const loginWithOtp = async (emailOrCode: string, otp: string) => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call

    const stored = otpStore[emailOrCode.toLowerCase()];

    if (!stored || stored.otp !== otp) {
        toast({ title: "Login Failed", description: "The OTP is incorrect.", variant: "destructive"});
        setLoading(false);
        return;
    }

    if (Date.now() > stored.expires) {
        toast({ title: "Login Failed", description: "The OTP has expired. Please request a new one.", variant: "destructive"});
        setLoading(false);
        return;
    }
    
    // OTP is correct, log the user in.
    delete otpStore[emailOrCode.toLowerCase()]; // OTP is used, so delete it.

    let role: "admin" | "user" = "user";
    let email = emailOrCode;

    const isLoginCode = emailOrCode === ADMIN_CODE;
    const isAdminEmail = ADMIN_EMAILS.includes(emailOrCode.toLowerCase());

    if (isLoginCode || isAdminEmail) {
        role = "admin";
        email = isLoginCode ? "admin@internal" : emailOrCode;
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
    // Mock API call for creating a user
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (ADMIN_EMAILS.includes(email.toLowerCase())) {
        setLoading(false);
        toast({
            title: "Signup Failed",
            description: "This email is reserved. Please use a different email.",
            variant: "destructive",
        });
        return;
    }
    
    setLoading(false);
    toast({
      title: "Signup Successful",
      description: `Welcome, ${email}! Please log in with your new account.`,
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

  const value = { user, loading, sendOtp, loginWithOtp, signup, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
