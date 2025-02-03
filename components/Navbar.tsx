"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Session } from "next-auth";
import Link from "next/link";

const Navbar = ({ session }: { session: Session | null }) => {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="w-full border-b border-neutral-900">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/" className="tracking-wide text-white font-bold text-xl">
          Plynt
        </Link>
        <nav>
          <ul className="hidden md:flex items-center space-x-8">
            {!session ? (
              <>
                <li>
                  <Link
                    href="/pricing"
                    className="text-neutral-300 text-base hover:text-blue-500"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sign-in"
                    className="text-neutral-300 text-base hover:text-blue-500"
                  >
                    Login
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    href="/dashboard"
                    className="text-neutral-300 text-base hover:text-blue-500"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/explore"
                    className="text-neutral-300 text-base hover:text-blue-500"
                  >
                    Explore
                  </Link>
                </li>
                <li>
                  <Link
                    href="/feed"
                    className="text-neutral-300 text-base hover:text-blue-500"
                  >
                    Feed
                  </Link>
                </li>
                <li>
                  <Link
                    href="/leaderboard"
                    className="text-neutral-300 text-base hover:text-blue-500"
                  >
                    Leaderboard
                  </Link>
                </li>
                <li>
                  <Link href="/my-profile">
                    <Avatar>
                      <AvatarImage
                        src={session.user?.image || undefined}
                        alt={session.user?.name || "User"}
                      />
                      <AvatarFallback className="bg-gray-700 text-white">
                        {getInitials(session.user?.name || "User")}
                      </AvatarFallback>
                    </Avatar>
                  </Link>
                </li>
              </>
            )}
          </ul>
          {/* Mobile View */}
          <div className="md:hidden">
            {!session ? (
              <ul className="flex items-center space-x-4">
                <li>
                  <Link
                    href="/pricing"
                    className="text-neutral-300 text-base hover:text-blue-500"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sign-in"
                    className="text-neutral-300text-base hover:text-blue-500"
                  >
                    Login
                  </Link>
                </li>
              </ul>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar>
                    <AvatarImage
                      src={session.user?.image || undefined}
                      alt={session.user?.name || "User"}
                    />
                    <AvatarFallback className="bg-neutral-600 text-white">
                      {getInitials(session.user?.name || "User")}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard">Dashboard</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/explore">Explore</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/feed">Feed</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/leaderboard">Leaderboard</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/my-profile">My Profile</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
