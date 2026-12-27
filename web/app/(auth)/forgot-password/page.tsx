"use client";

import { useState } from "react";
import Link from "next/link";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { ShowcaseForgotPassword } from "@/components/auth/ShowcaseForgotPassword";
import { Input } from "@/components/ui/input";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a381ff]";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await authClient.requestPasswordReset({
      email,
      redirectTo: `${window.location.origin}/reset-password`,
    });
    // Always show success to prevent email enumeration
    setSent(true);
    setLoading(false);
  };

  return (
    <AuthLayout showcase={<ShowcaseForgotPassword />}>
      <div className="flex flex-col gap-8">
        <div>
          <p className="badge-harvest inline-flex px-3 py-1 text-[13px]">Step 1 of 2</p>
          <h1 className="mt-4 text-[2rem] font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-[2.5rem]">
            {sent ? "Check your inbox" : "Forgot your password?"}
          </h1>
          {/* Same node in both states, so the change is announced */}
          <p aria-live="polite" className="mt-3 text-base leading-[1.55] text-[#bbbbbb]">
            {sent ? (
              <>
                If <span className="text-[#e5e7e6] wrap-anywhere">{email}</span> has a Silo account, a reset
                link is on its way. It works once and expires in 1 hour.
              </>
            ) : (
              "Enter the email you use for Silo and we’ll send you a link to set a new password."
            )}
          </p>
        </div>

        {!sent ? (
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="registered-email" className="mb-2 block text-sm font-medium text-[#bbbbbb]">
                Email
              </label>
              <Input
                id="registered-email"
                type="email"
                placeholder="you@example.com"
                className="input-harvest h-12 px-5 text-base placeholder:text-[#9a9a9a] md:text-base"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`btn-primary-harvest inline-flex h-12 w-full items-center justify-center gap-2 px-6 text-base disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS}`}
            >
              {loading ? "Sending link…" : "Send reset link"}
              {!loading && <ArrowRight className="size-4" aria-hidden="true" />}
            </button>
          </form>
        ) : (
          <p className="text-sm leading-[1.5] text-[#bbbbbb]">
            Nothing after a few minutes? Check your spam folder, or{" "}
            <button
              type="button"
              onClick={() => setSent(false)}
              className={`rounded-sm font-semibold text-[#c9b6ff] underline decoration-[#c9b6ff]/40 underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-[#c9b6ff] ${FOCUS}`}
            >
              try another email
            </button>
            .
          </p>
        )}

        <Link
          href="/login"
          className={`inline-flex min-h-11 items-center gap-1.5 self-center rounded-full px-3 text-sm text-[#bbbbbb] transition-colors hover:text-white ${FOCUS}`}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to sign in
        </Link>
      </div>
    </AuthLayout>
  );
}
