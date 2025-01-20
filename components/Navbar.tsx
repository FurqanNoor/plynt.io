"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { Session } from "next-auth";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = ({ session }: { session: Session | null }) => {
  const pathname = usePathname();

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="my-10 flex justify-between items-center gap-5">
      <Link href="/" className="font-bold text-2xl">
        Plynt
      </Link>
      <nav>
        <ul className="flex items-center space-x-6">
          {!session ? (
            <>
              <li>
                <Link
                  href="/pricing"
                  className={cn(
                    "text-base cursor-pointer capitalize",
                    pathname === "/pricing"
                      ? "text-light-200"
                      : "text-light-100"
                  )}
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/sign-in"
                  className={cn(
                    "text-base cursor-pointer capitalize",
                    pathname === "/sign-in" ? "text-light-200" : "text-light-100"
                  )}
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
                  className={cn(
                    "text-base cursor-pointer capitalize",
                    pathname === "/dashboard"
                      ? "text-light-200"
                      : "text-light-100"
                  )}
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/leaderboard"
                  className={cn(
                    "text-base cursor-pointer capitalize",
                    pathname === "/leaderboard"
                      ? "text-light-200"
                      : "text-light-100"
                  )}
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
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {getInitials(session.user?.name || "User")}
                    </AvatarFallback>
                  </Avatar>
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
