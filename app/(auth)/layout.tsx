import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

const layout = async ({ children }: { children: ReactNode }) => {
  const session = await auth();

  if (session) redirect("/my-profile");

  return (
    <main className="text-stone-100">
      <div>
        <div className="">{children}</div>
      </div>
    </main>
  );
};

export default layout;
