import { auth, signOut } from "@/auth"
import { Button } from "@/components/ui/button"
import { redirect } from "next/navigation"

export default async function ProfileAndLogoutPage() {
  const session = await auth()

  if (!session) {
    redirect("/")
  }

  // Log user information for debugging
  console.log("User session:", JSON.stringify(session, null, 2))

  async function handleLogout() {
    "use server"
    await signOut()
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4">My Profile</h1>
        <div className="mb-4">
          <p>
            <strong>Name:</strong> {session.user?.name || "N/A"}
          </p>
          <p>
            <strong>Email:</strong> {session.user?.email || "N/A"}
          </p>
          {/* Add more user information here as needed */}
        </div>
        <form action={handleLogout}>
          <Button type="submit" className="w-full">
            Logout
          </Button>
        </form>
      </div>
    </div>
  )
}

