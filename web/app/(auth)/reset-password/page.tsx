"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { ShowcaseResetPassword } from "@/components/auth/ShowcaseResetPassword";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { PasswordStrengthMeter } from "@/components/auth/PasswordStrengthMeter";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a381ff]";
const CTA = `btn-primary-harvest inline-flex h-12 w-full items-center justify-center gap-2 px-6 text-base disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS}`;
const FIELD = "input-harvest h-12 pl-5 pr-12 text-base placeholder:text-[#9a9a9a] md:text-base";
const LABEL = "text-sm font-medium text-[#bbbbbb]";
const H1 = "mt-4 text-[2rem] font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-[2.5rem]";
const BODY = "mt-3 text-base leading-[1.55] text-[#bbbbbb]";

function BackToSignIn() {
  return (
    <Link
      href="/login"
      className={`inline-flex min-h-11 items-center gap-1.5 self-center rounded-full px-3 text-sm text-[#bbbbbb] transition-colors hover:text-white ${FOCUS}`}
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Back to sign in
    </Link>
  );
}

// Static header, server-rendered while useSearchParams resolves on the client.
function Header({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="badge-harvest inline-flex px-3 py-1 text-[13px]">Step 2 of 2</p>
      <h1 className={H1}>{title}</h1>
      <p aria-live="polite" className={BODY}>{children}</p>
    </div>
  );
}

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    if (password !== confirm) {
      toast.error("Passwords don't match");
      return;
    }
    setLoading(true);
    const { error } = await authClient.resetPassword({ newPassword: password, token });
    if (error) {
      toast.error(error.message ?? "Password reset failed");
      setLoading(false);
      return;
    }
    setDone(true);
    setLoading(false);
  };

  if (!token) {
    return (
      <div className="flex flex-col gap-8">
        <Header title="This reset link is incomplete">
          Open the link from your reset email again. If it’s more than an hour old, request a new one.
        </Header>
        <Link href="/forgot-password" className={CTA}>
          Request a new link
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <BackToSignIn />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <Header title={done ? "Password updated" : "Choose a new password"}>
        {done
          ? "Sign in with your new password to get back to your files."
          : "You’ll use it the next time you sign in on any device."}
      </Header>

      {!done ? (
        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <div>
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <label htmlFor="new-password" className={LABEL}>
                New password
              </label>
              <span id="new-password-hint" className="font-mono text-xs text-[#bbbbbb]">
                8+ characters
              </span>
            </div>
            <PasswordInput
              id="new-password"
              aria-describedby="new-password-hint"
              className={FIELD}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
            />
            <PasswordStrengthMeter password={password} />
          </div>

          <div>
            <label htmlFor="confirm-password" className={`mb-2 block ${LABEL}`}>
              Confirm password
            </label>
            <PasswordInput
              id="confirm-password"
              placeholder="Type it again"
              className={FIELD}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              autoComplete="new-password"
            />
          </div>

          <button type="submit" disabled={loading} className={CTA}>
            {loading ? "Updating password…" : "Update password"}
            {!loading && <ArrowRight className="size-4" aria-hidden="true" />}
          </button>
        </form>
      ) : (
        <Link href="/login" className={CTA}>
          Sign in
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}

      {!done && <BackToSignIn />}
    </div>
  );
}

export default function ResetPasswordPage() {
  // Layout and showcase sit outside Suspense so they are in the server HTML
  // and visible on first paint; only the form waits for the URL token.
  return (
    <AuthLayout showcase={<ShowcaseResetPassword />}>
      <Suspense
        fallback={
          <Header title="Choose a new password">
            You’ll use it the next time you sign in on any device.
          </Header>
        }
      >
        <ResetPasswordContent />
      </Suspense>
    </AuthLayout>
  );
}
