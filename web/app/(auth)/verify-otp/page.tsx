"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { ShowcaseSignup } from "@/components/auth/ShowcaseSignup";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const RESEND_COOLDOWN_SECONDS = 30;

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a381ff]";
const CTA = `btn-primary-harvest inline-flex h-12 w-full items-center justify-center gap-2 px-6 text-base disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS}`;
const H1 = "text-[2rem] font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-[2.5rem]";
const BODY = "mt-3 text-base leading-[1.55] text-[#bbbbbb]";
// 48px tall; width flexes to 44px at a 390px phone, 56px max.
const SLOT =
  "size-12 min-w-0 max-w-14 flex-1 rounded-xl border border-[#4a4a4a] bg-[#1e1e1e]/70 text-xl font-semibold text-white first:rounded-l-xl last:rounded-r-xl transition-[border-color,box-shadow] duration-200";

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
function Header({ children }: { children?: React.ReactNode }) {
  return (
    <div>
      <p className="badge-harvest mb-4 inline-flex items-center gap-1.5 px-3 py-1 text-[13px]">
        <Clock className="size-3.5" aria-hidden="true" />
        Codes expire after 5 minutes
      </p>
      <h1 className={H1}>Verify your email</h1>
      {children}
    </div>
  );
}

function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  async function handleVerify(code: string) {
    setLoading(true);
    const { error } = await authClient.emailOtp.verifyEmail({ email, otp: code });
    if (error) {
      toast.error(error.message ?? "Invalid or expired code");
      setOtp("");
      setLoading(false);
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  async function handleResend() {
    if (cooldown > 0) return;
    const { error } = await authClient.emailOtp.sendVerificationOtp({ email, type: "email-verification" });
    if (error) {
      toast.error(error.message ?? "Could not resend code");
      return;
    }
    toast.success("New code sent, check your inbox.");
    setCooldown(RESEND_COOLDOWN_SECONDS);
  }

  if (!email) {
    return (
      <div className="flex flex-col gap-8">
        <div>
          <h1 className={H1}>Which email should we verify?</h1>
          <p className={BODY}>
            This page needs the address you signed up with. Sign in again to get a new code, or create
            an account.
          </p>
        </div>
        <Link href="/login" className={CTA}>
          Go to sign in
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link
          href="/signup"
          className={`inline-flex min-h-11 items-center self-center rounded-full px-3 text-sm text-[#bbbbbb] transition-colors hover:text-white ${FOCUS}`}
        >
          Create an account
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <Header>
        <p id="otp-hint" className={BODY}>
          Enter the 6-digit code we sent to <span className="text-[#e5e7e6] wrap-anywhere">{email}</span>.
        </p>
      </Header>

      <div className="flex flex-col gap-5">
        <div>
          <label htmlFor="otp-code" className="mb-2 block text-sm font-medium text-[#bbbbbb]">
            Verification code
          </label>
          {/* input-otp renders one real <input>; the label and hint attach to it */}
          <InputOTP
            id="otp-code"
            aria-describedby="otp-hint"
            maxLength={6}
            value={otp}
            onChange={setOtp}
            onComplete={handleVerify}
            disabled={loading}
            containerClassName="w-full"
          >
            <InputOTPGroup className="w-full gap-1.5 sm:gap-2.5">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <InputOTPSlot key={i} index={i} className={SLOT} />
              ))}
            </InputOTPGroup>
          </InputOTP>
        </div>

        <button
          type="button"
          onClick={() => handleVerify(otp)}
          disabled={loading || otp.length !== 6}
          className={CTA}
        >
          {loading ? "Verifying…" : "Verify email"}
        </button>

        <p className="text-center text-sm text-[#bbbbbb]">
          Didn’t get it?{" "}
          <button
            type="button"
            onClick={handleResend}
            disabled={cooldown > 0}
            className={`inline-block rounded-sm py-1 font-semibold text-[#c9b6ff] underline decoration-[#c9b6ff]/40 underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-[#c9b6ff] disabled:cursor-not-allowed disabled:text-[#bbbbbb] disabled:no-underline ${FOCUS}`}
          >
            {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
          </button>
        </p>
      </div>

      <BackToSignIn />
    </div>
  );
}

export default function VerifyOtpPage() {
  // Layout and showcase sit outside Suspense so they are in the server HTML
  // and visible on first paint; only the form waits for the email param.
  return (
    <AuthLayout showcase={<ShowcaseSignup />}>
      <Suspense fallback={<Header />}>
        <VerifyOtpContent />
      </Suspense>
    </AuthLayout>
  );
}
