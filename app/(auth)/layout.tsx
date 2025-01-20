import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

const layout = async ({ children }: { children: ReactNode }) => {
  const session = await auth();

  if (session) redirect("/dashboard");

  return (
    <main className="bg-stone-950">
      <div className="flex flex-row gap-3">
        <h1 className="text-2xl font-semibold text-white">Plynt</h1>
      </div>

      <div>{children}</div>
    </main>
  );
};

export default layout;
