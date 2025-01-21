"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { toast } from "@/hooks/use-toast"

const formSchema = z.object({
  name: z.string().min(2).max(255).optional(),
  email: z.string().email(),
  password: z.string().min(8).optional(),
})

type FormData = z.infer<typeof formSchema>

interface AuthFormProps {
  type: "signIn" | "signUp"
}

export default function AuthForm({ type }: AuthFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  })

  async function onSubmit(data: FormData) {
    setIsLoading(true)

    try {
      const result = await signIn("credentials", {
        ...data,
        redirect: false,
      })

      if (result?.error) {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        })
      } else {
        toast({
          title: "Success",
          description: type === "signIn" ? "Signed in successfully" : "Account created successfully",
        })
        router.push("/dashboard")

        // Log user information for debugging
        console.log("Login successful. User information:")
        console.log("Email:", data.email)
        if (data.name) {
          console.log("Name:", data.name)
        }
        console.log("Auth result:", result)

        // You might want to fetch additional user data here if available
        // For example, if you have a user profile API:
        // const userProfile = await fetchUserProfile(result.user.id)
        // console.log("User profile:", userProfile)
      }
    } catch (error) {
      console.error("Login error:", error)
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleProviderSignIn = (provider: string) => {
    setIsLoading(true)
    signIn(provider, { callbackUrl: "/my-profile" })
  }

  return (
    <div className="w-full space-y-6 rounded-lg border border-stone-800 bg-stone-900/50 p-6 backdrop-blur-sm">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold text-white">{type === "signIn" ? "Sign In" : "Create an Account"}</h1>
        <p className="text-stone-300">
          {type === "signIn"
            ? "Enter your email to sign in to your account"
            : "Enter your email to create a new account"}
        </p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {type === "signUp" && (
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-stone-200">Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="John Doe"
                      {...field}
                      className="border-stone-800 bg-stone-950 text-stone-200 placeholder:text-stone-600"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
          )}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-stone-200">Email</FormLabel>
                <FormControl>
                  <Input
                    placeholder="m@example.com"
                    {...field}
                    className="border-stone-800 bg-stone-950 text-stone-200 placeholder:text-stone-600"
                  />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-stone-200">Password</FormLabel>
                <FormControl>
                  <Input type="password" {...field} className="border-stone-800 bg-stone-950 text-stone-200" />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full bg-purple-600 text-white hover:bg-purple-700" disabled={isLoading}>
            {type === "signIn" ? "Sign In" : "Sign Up"}
          </Button>
        </form>
      </Form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-stone-800" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-stone-900/50 px-2 text-stone-500">Or continue with</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Button
          variant="outline"
          onClick={() => handleProviderSignIn("google")}
          disabled={isLoading}
          className="border-stone-800 bg-stone-900 text-stone-200 hover:bg-stone-800 hover:text-white"
        >
          Google
        </Button>
        <Button
          variant="outline"
          onClick={() => handleProviderSignIn("github")}
          disabled={isLoading}
          className="border-stone-800 bg-stone-900 text-stone-200 hover:bg-stone-800 hover:text-white"
        >
          GitHub
        </Button>
      </div>
      <div className="text-center text-sm text-stone-400">
        {type === "signIn" ? (
          <>
            Don&#39;t have an account?{" "}
            <Link href="/sign-up" className="font-semibold text-purple-400 hover:text-purple-300">
              Sign up
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link href="/sign-in" className="font-semibold text-purple-400 hover:text-purple-300">
              Sign in
            </Link>
          </>
        )}
      </div>
    </div>
  )
}

