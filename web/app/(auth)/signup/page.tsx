"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { ShowcaseSignup } from "@/components/auth/ShowcaseSignup";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { PasswordStrengthMeter } from "@/components/auth/PasswordStrengthMeter";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

// Pill input from the glass system; 16px text everywhere (no iOS zoom).
const FIELD = "input-harvest h-12 px-5 text-base md:text-base placeholder:text-ash-wisp";

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (password.length < 8) {
      setAuthError("Password must be at least 8 characters");
      toast.error("Password must be at least 8 characters");
      return;
    }
    if (password !== confirmPassword) {
      setAuthError("Passwords don't match");
      toast.error("Passwords don't match");
      return;
    }
    setLoading(true);
    const { error } = await authClient.signUp.email({
      email,
      password,
      name: fullName || email,
    });
    if (error) {
      const msg = error.message ?? "Registration failed";
      setAuthError(msg);
      toast.error(msg);
      setLoading(false);
      return;
    }
    toast.success("Account created, enter the code we emailed you.");
    router.push(`/verify-otp?email=${encodeURIComponent(email)}`);
  };

  return (
    <AuthLayout showcase={<ShowcaseSignup />}>
      <div className="flex flex-col gap-6">
        <div>
          <p className="badge-harvest mb-4 inline-flex items-center gap-1.5 px-3 py-1 font-mono text-xs">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Free account
          </p>
          <h1 className="mb-2.5 text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-paper-white sm:text-[2.75rem]">
            Make your <span className="text-[#c9b6ff]">vault</span>
          </h1>
          <p className="text-base leading-relaxed text-silver-smoke">
            5 GB free. Every file you upload stays private until you share it.
          </p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label htmlFor="full-name" className="pl-1 text-sm font-medium text-silver-smoke">
              Full name
            </label>
            <Input
              id="full-name"
              type="text"
              placeholder="Alex Chen"
              className={FIELD}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="name"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email-address" className="pl-1 text-sm font-medium text-silver-smoke">
              Email address
            </label>
            <Input
              id="email-address"
              type="email"
              placeholder="you@company.com"
              className={FIELD}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="pl-1 text-sm font-medium text-silver-smoke">
              Password
            </label>
            <PasswordInput
              id="password"
              placeholder="At least 8 characters"
              className={FIELD}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
            />
            <PasswordStrengthMeter password={password} />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="confirm-password" className="pl-1 text-sm font-medium text-silver-smoke">
              Confirm password
            </label>
            <PasswordInput
              id="confirm-password"
              placeholder="Type it once more"
              className={FIELD}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              autoComplete="new-password"
            />
          </div>

          {authError && (
            <p className="rounded-2xl border border-destructive/35 bg-destructive/10 px-4 py-3 text-sm text-[#fca5a5]">
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary-harvest mt-1 inline-flex h-12 w-full items-center justify-center gap-2 text-base focus-visible:outline-2 focus-visible:outline-offset-3 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating your account…" : "Create account"}
            {!loading && <ArrowRight className="size-4" aria-hidden="true" />}
          </button>

          <p className="text-center text-xs leading-relaxed text-ash-wisp">
            By creating an account you agree to our{" "}
            <Link
              href="/terms"
              className="rounded underline underline-offset-2 transition-colors hover:text-[#c9b6ff] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="rounded underline underline-offset-2 transition-colors hover:text-[#c9b6ff] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </form>

        <p className="text-center text-sm text-silver-smoke">
          Already have an account?{" "}
          <Link
            href="/login"
            className="rounded font-semibold text-[#c9b6ff] underline decoration-[#c9b6ff]/40 underline-offset-4 transition-colors hover:decoration-[#c9b6ff] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
