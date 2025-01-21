"use client";
import AuthForm from "@/components/AuthForm";
import { signUp } from "@/lib/actions/auth";
import { signUpSchema } from "@/lib/validations";

export default function SignInPage() {

  return (
    <div className="relative min-h-screen w-full bg-stone-950 flex items-center justify-center">
      <div className="absolute inset-0 glow-effect" />
      <div className="container relative flex h-screen w-screen flex-col items-center justify-center">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px]">
          <AuthForm
            type="SIGN_UP"
            schema={signUpSchema}
            defaultValues={{ name: "",email: "", password: "" }}
            onSubmit={signUp}
          />
        </div>
      </div>
    </div>
  );
}
