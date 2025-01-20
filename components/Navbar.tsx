"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
    <header className={`w-full border-b border-gray-900`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/" className="tracking-wide text-white font-bold text-xl">
          Plynt
        </Link>
        <nav>
          <ul className="flex items-center space-x-8">
            {!session ? (
              <>
                <li>
                  <Link
                    href="/pricing"
                    className="text-stone-300 text-base hover:text-purple-300"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sign-in"
                    className="text-stone-300 text-base hover:text-purple-300"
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
                    className="text-stone-300 text-base hover:text-purple-300"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/leaderboard"
                    className="text-stone-300 text-base hover:text-purple-300"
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
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
