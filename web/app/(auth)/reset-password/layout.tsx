import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/reset-password" },
  title: "New password",
  description: "Set a new password for your Silo account.",
};

export default function ResetPasswordLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
