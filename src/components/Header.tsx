"use client";

import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { Button } from "./ui/button";
import { Package, Shield, LogIn, LogOut, UserPlus, Home } from "lucide-react";
import { useRouter } from "next/navigation";

export function Header() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  return (
    <header className="bg-card border-b shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 text-lg font-headline font-bold text-primary">
            <Package className="w-6 h-6" />
            <span>RoleAuthProductApp</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
                <Link href="/"><Home/> Home</Link>
            </Button>
            {user?.role === "admin" && (
              <Button variant="ghost" size="sm" asChild>
                <Link href="/admin"><Shield/> Admin</Link>
              </Button>
            )}
            
            {loading ? null : user ? (
              <>
                <span className="text-sm text-muted-foreground hidden sm:inline">
                  {user.email}
                </span>
                <Button variant="outline" size="sm" onClick={logout}>
                  <LogOut />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => router.push("/signup")}>
                    <UserPlus />
                    Sign Up
                </Button>
                <Button size="sm" onClick={() => router.push("/login")}>
                    <LogIn />
                    Login
                </Button>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
