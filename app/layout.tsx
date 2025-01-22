import { auth } from "@/auth";
import type { Metadata } from "next";
import { SessionProvider } from "next-auth/react";
import localFont from "next/font/local";
import { ReactNode } from "react";
import "./globals.css";


const Font = localFont({
  src: "./fonts/basiersquare.woff2",
  style: "regular",
});

export const metadata: Metadata = {
  title: "Plynt.io",
  description:
    "Plynt.io is a habit tracker that has some unique features to make tracking habits more fun and interactive",
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
  const session = await auth();

  return (
    <html lang="en" className={Font.className}>
      <SessionProvider session={session}>
        <body className="bg-stone-950 glow-effect">{children}</body>
      </SessionProvider>
    </html>
  );
};

export default RootLayout;
