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
import Image from "next/image";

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
            <Image src="https://cdn.shopify.com/s/files/1/0640/8660/5907/files/fto-ws-logo1.png?v=1757571463" alt="FTO-Wholesale Logo" width={40} height={40} className="rounded-md" />
            <span className="hidden sm:inline-block">FTO-Wholesale</span>
          </Link>
          <nav className="flex items-center gap-2 sm:gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <Home /> <span className="hidden sm:inline-block ml-2">Home</span>
              </Link>
            </Button>
            {user?.role === "admin" && (
              <Button variant="ghost" size="sm" asChild>
                <Link href="/admin">
                  <Shield /> <span className="hidden sm:inline-block ml-2">Admin</span>
                </Link>
              </Button>
            )}

            {loading ? null : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <User className="mr-0 sm:mr-2" />
                    <span className="hidden sm:inline-block">{user.email}</span>
                    <ChevronDown className="ml-0 sm:ml-2" />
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
                  <span className="hidden sm:inline-block ml-2">Sign Up</span>
                </Button>
                <Button size="sm" onClick={() => router.push("/login")}>
                  <LogIn />
                  <span className="hidden sm:inline-block ml-2">Login</span>
                </Button>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
