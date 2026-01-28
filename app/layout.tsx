import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "WorkyHQ  Andrea Dashboard",
  description: "Live view of what Andrea (Ace) is working on for WorkyHQ."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
