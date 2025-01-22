import { auth, signOut } from "@/auth";
import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";

export default async function ProfileAndLogoutPage() {
  const session = await auth();

  if (!session) {
    redirect("/");
  }

  async function handleLogout() {
    "use server";
    await signOut();
  }

  return (
    <div className="text-black flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4">My Profile</h1>
        <div className="mb-4">
          <p>
            <strong>Name:</strong> {session.user?.name || "N/A"}
          </p>
          <p>
            <strong>Email:</strong> {session.user?.email || "N/A"}
          </p>
        </div>
        <form action={handleLogout}>
          <Button type="submit" className="w-full">
            Logout
          </Button>
        </form>
      </div>
    </div>
  );
}
