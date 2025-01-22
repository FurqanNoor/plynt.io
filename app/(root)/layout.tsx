import { auth } from "@/auth";
import { db } from "@/database/drizzle";
import { users } from "@/database/schema";
import { eq } from "drizzle-orm";

import { ReactNode } from "react";
import Navbar from "../../components/Navbar";
import { after } from "next/server";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

const Layout = async ({ children }: { children: ReactNode }) => {
  const session = await auth();

  after(async () => {
    if (!session?.user?.id) return;

    const user = await db
      .select()
      .from(users)
      .where(eq(users.id, session?.user?.id))
      .limit(1);

    if (user[0].lastActivityDate === new Date().toISOString().slice(0, 10))
      return;

    await db
      .update(users)
      .set({ lastActivityDate: new Date().toISOString().slice(0, 10) })
      .where(eq(users.id, session?.user?.id));
  });

  return (
    <main className="flex min-h-screen flex-1 flex-col bg-top bg-stone-950 text-white glow-effect">
      <div className="">
        <Navbar session={session} />
        <Hero />
        <div>{children}</div>
        <Footer/>
      </div>
    </main>
  );
};

export default Layout;
