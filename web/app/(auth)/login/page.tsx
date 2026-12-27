"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { ShowcaseLogin } from "@/components/auth/ShowcaseLogin";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { ArrowRight, Lock } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

// Pill input from the glass system; 16px text everywhere (no iOS zoom).
const FIELD = "input-harvest h-12 px-5 text-base md:text-base placeholder:text-ash-wisp";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [needsVerification, setNeedsVerification] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAuthError(null);
    setNeedsVerification(false);
    const { error } = await authClient.signIn.email({ email, password });
    if (error) {
      const verified = error.code !== "EMAIL_NOT_VERIFIED";
      const msg = verified ? "Invalid email or password" : "Verify your email before signing in.";
      setAuthError(msg);
      setNeedsVerification(!verified);
      toast.error(msg);
      setLoading(false);
      return;
    }
    router.push("/dashboard");
    router.refresh();
  };

  const handleResend = async () => {
    await authClient.emailOtp.sendVerificationOtp({ email, type: "email-verification" });
    router.push(`/verify-otp?email=${encodeURIComponent(email)}`);
  };

  return (
    <AuthLayout showcase={<ShowcaseLogin />}>
      <div className="flex flex-col gap-7">
        <div>
          <p className="badge-harvest mb-4 inline-flex items-center gap-1.5 px-3 py-1 font-mono text-xs">
            <Lock className="size-3.5" aria-hidden="true" />
            Secure sign-in
          </p>
          <h1 className="mb-2.5 text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-paper-white sm:text-[2.75rem]">
            Open your <span className="text-[#c9b6ff]">vault</span>
          </h1>
          <p className="text-base leading-relaxed text-silver-smoke">Sign in to get back to your files.</p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label htmlFor="email-address" className="pl-1 text-sm font-medium text-silver-smoke">
              Email address
            </label>
            <Input
              id="email-address"
              type="email"
              placeholder="alex@company.com"
              className={FIELD}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between pl-1">
              <label htmlFor="password" className="text-sm font-medium text-silver-smoke">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="rounded py-1 text-sm text-silver-smoke underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#c9b6ff] hover:decoration-[#c9b6ff] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Forgot password?
              </Link>
            </div>
            <PasswordInput
              id="password"
              placeholder="Your password"
              className={FIELD}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          {authError && (
            <p className="rounded-2xl border border-destructive/35 bg-destructive/10 px-4 py-3 text-sm text-[#fca5a5]">
              {authError}
              {needsVerification && (
                <button
                  type="button"
                  onClick={handleResend}
                  className="ml-2 inline-flex min-h-6 items-center rounded font-semibold underline underline-offset-2 transition-colors hover:text-paper-white focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  Enter code
                </button>
              )}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary-harvest mt-1 inline-flex h-12 w-full items-center justify-center gap-2 text-base focus-visible:outline-2 focus-visible:outline-offset-3 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign in"}
            {!loading && <ArrowRight className="size-4" aria-hidden="true" />}
          </button>
        </form>

        <p className="text-center text-sm text-silver-smoke">
          New to Silo?{" "}
          <Link
            href="/signup"
            className="rounded font-semibold text-[#c9b6ff] underline decoration-[#c9b6ff]/40 underline-offset-4 transition-colors hover:decoration-[#c9b6ff] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Create a free account with 5 GB
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
