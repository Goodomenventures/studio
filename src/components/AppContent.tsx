"use client";

import { useAuth } from "@/hooks/useAuth";
import SplashScreen from "@/components/SplashScreen";
import { Header } from "@/components/Header";
import { Toaster } from "@/components/ui/toaster";
import { ReactNode } from "react";
import WhatsAppButton from "./WhatsAppButton";

export function AppContent({ children }: { children: ReactNode }) {
  const { loading } = useAuth();

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <>
      <Header />
      <main className="flex-grow">{children}</main>
      <Toaster />
      <WhatsAppButton />
    </>
  );
}
