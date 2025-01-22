"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  DefaultValues,
  FieldValues,
  Path,
  SubmitHandler,
  useForm,
  UseFormReturn,
} from "react-hook-form";
import { ZodType } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { FIELD_NAMES, FIELD_TYPES } from "@/constants";

interface Props<T extends FieldValues> {
  schema: ZodType<T>;
  defaultValues: T;
  onSubmit: (data: T) => Promise<{ success: boolean; error?: string }>;
  type: "SIGN_IN" | "SIGN_UP";
}

const AuthForm = <T extends FieldValues>({
  schema,
  defaultValues,
  onSubmit,
  type,
}: Props<T>) => {
  const router = useRouter();
  const isSignedIn = type === "SIGN_IN";

  const form: UseFormReturn<T> = useForm({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as DefaultValues<T>,
  });

  const handleSubmit: SubmitHandler<T> = async (data) => {
    const result = await onSubmit(data);

    if (result.success) {
      toast({
        title: "Success",
        description: isSignedIn
          ? "You have successfully signed in"
          : "You have successfully signed up",
      });
      router.push("/dashboard");
    } else {
      toast({
        title: `Error ${isSignedIn ? "signing in" : "signing up"}`,
        description: result.error ?? "An unexpected error occurred",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="w-full space-y-6 rounded-lg border border-stone-800 bg-stone-900/50 p-6 backdrop-blur-sm">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold text-white">
          {isSignedIn ? "Sign In" : "Create an Account"}
        </h1>
        <p className="text-stone-300">
          {isSignedIn
            ? "Enter your email to sign in to your account"
            : "Enter your email to create a new account"}
        </p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          {Object.keys(defaultValues).map((field) => (
            <FormField
              key={field}
              control={form.control}
              name={field as Path<T>}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="capitalize">
                    {FIELD_NAMES[field.name as keyof typeof FIELD_NAMES]}
                  </FormLabel>
                  <FormControl>
                    <Input
                      required
                      type={FIELD_TYPES[field.name as keyof typeof FIELD_TYPES]}
                      {...field}
                      className="form-input"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          <Button
            type="submit"
            className="w-full bg-purple-600 text-white hover:bg-purple-700"
          >
            {isSignedIn ? "Sign In" : "Sign Up"}
          </Button>
        </form>
      </Form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-stone-800" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-stone-900/50 px-2 text-stone-500">
            Or continue with
          </span>
        </div>
      </div>
      <div className="text-center text-sm text-stone-400">
        {isSignedIn ? (
          <>
            Don&#39;t have an account?{" "}
            <Link
              href="/sign-up"
              className="font-semibold text-purple-400 hover:text-purple-300"
            >
              Sign up
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-semibold text-purple-400 hover:text-purple-300"
            >
              Sign in
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthForm;
