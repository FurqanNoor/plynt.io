import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create a new account",
};

export default function SignUpPage() {
  return (
    <div className="relative min-h-screen w-full bg-stone-950 flex items-center justify-center">
      <div className="absolute inset-0 glow-effect" />
      <div className="container relative flex h-screen w-screen flex-col items-center justify-center">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px]">
          <AuthForm type="signUp" />
        </div>
      </div>
    </div>
  );
}
