import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/forgot-password" },
  title: "Reset password",
  description: "Request a password reset link for your Silo account.",
};

export default function ForgotPasswordLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
