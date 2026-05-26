import type { Metadata } from "next";
import "./globals.css";

const appTitle = process.env.NEXT_PUBLIC_APP_TITLE || "Product Discovery Agent";

export const metadata: Metadata = {
  title: appTitle,
  description:
    "AI-powered product discovery from strategy to roadmap — Phase 0 through Phase 4.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans bg-slate-900 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
