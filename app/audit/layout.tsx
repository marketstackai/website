import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Audit Report",
  robots: { index: false },
};

export default function AuditLayout({ children }: { children: React.ReactNode }) {
  return children;
}
