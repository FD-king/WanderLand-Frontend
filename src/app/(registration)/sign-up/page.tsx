"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

const fieldClass =
  "h-10 rounded-[2px] border-neutral-200 bg-[#F8FAFC] pl-10 text-sm text-neutral-900 shadow-none placeholder:text-neutral-400 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/20";

const iconClass =
  "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = Object.fromEntries(
      new FormData(event.currentTarget).entries(),
    ) as {
      name: string;
      email: string;
      password: string;
      confirmPassword: string;
    };

    const { name, email, password, confirmPassword } = data;

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const { data: resData, error } = await authClient.signUp.email({
      name,
      email,
      password,
      callbackURL: "/",
    });

    console.log("form data:", resData);
    console.log("form data error:", error);
  };

  return (
    <section className="bg-[#F8FAFC] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[420px] px-4 sm:px-0">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-light tracking-tight text-neutral-900 sm:text-[40px]">
            Create Account
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Start your adventure with Wanderlust
          </p>
        </div>

        <div className="mt-8 border border-neutral-200 bg-white p-7 shadow-[0_1px_4px_rgba(0,0,0,0.08)] sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <Label
                htmlFor="name"
                className="text-[13px] font-medium text-neutral-900"
              >
                Full Name
              </Label>
              <div className="relative mt-2">
                <User className={iconClass} />
                <Input
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  autoComplete="name"
                  className={fieldClass}
                />
              </div>
            </div>

            <div>
              <Label
                htmlFor="email"
                className="text-[13px] font-medium text-neutral-900"
              >
                Email Address
              </Label>
              <div className="relative mt-2">
                <Mail className={iconClass} />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  className={fieldClass}
                />
              </div>
            </div>

            <div>
              <Label
                htmlFor="password"
                className="text-[13px] font-medium text-neutral-900"
              >
                Password
              </Label>
              <div className="relative mt-2">
                <Lock className={iconClass} />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  className={`${fieldClass} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-400 transition-colors hover:text-neutral-600"
                >
                  {showPassword ? (
                    <Eye className="size-4" />
                  ) : (
                    <EyeOff className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <Label
                htmlFor="confirm-password"
                className="text-[13px] font-medium text-neutral-900"
              >
                Confirm Password
              </Label>
              <div className="relative mt-2">
                <Lock className={iconClass} />
                <Input
                  id="confirm-password"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  className={`${fieldClass} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((visible) => !visible)}
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-400 transition-colors hover:text-neutral-600"
                >
                  {showConfirmPassword ? (
                    <Eye className="size-4" />
                  ) : (
                    <EyeOff className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="mt-2 h-10 w-full rounded-[2px] bg-brand text-[13px] font-medium text-white hover:bg-brand/90"
            >
              Create Account
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-neutral-500">
            <span className="h-px flex-1 bg-neutral-200" />
            Or sign up with
            <span className="h-px flex-1 bg-neutral-200" />
          </div>

          <Button
            type="button"
            variant="outline"
            className="h-10 w-full gap-2 rounded-[2px] border-neutral-200 bg-white text-[13px] font-medium text-neutral-900 hover:bg-neutral-50"
          >
            <svg viewBox="0 0 48 48" className="size-4" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
              />
              <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
              />
              <path
                fill="#FBBC05"
                d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
              />
              <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
              />
            </svg>
            Sign Up With Google
          </Button>

          <p className="mt-6 text-center text-sm text-neutral-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-brand hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default SignUpPage;
