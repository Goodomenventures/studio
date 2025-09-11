"use client";

import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { Button } from "./ui/button";
import {
  Rocket,
  Shield,
  LogIn,
  LogOut,
  UserPlus,
  Home,
  User,
  ChevronDown,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";

export function Header() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  return (
    <header className="bg-card border-b shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-headline font-bold text-primary"
          >
            <Rocket />
            <span>My Awesome App</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <Home /> Home
              </Link>
            </Button>
            {user?.role === "admin" && (
              <Button variant="ghost" size="sm" asChild>
                <Link href="/admin">
                  <Shield /> Admin
                </Link>
              </Button>
            )}

            {loading ? null : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <User className="mr-2" />
                    {user.email}
                    <ChevronDown className="ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push('/account/change-password')}>
                    Change Password
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={logout} className="text-destructive focus:text-destructive">
                    <LogOut className="mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => router.push("/signup")}
                >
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
