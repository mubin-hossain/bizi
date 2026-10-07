import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Bizi — Build what fits you",
  description:
    "Discover a business you can realistically start, with a step-by-step roadmap to your first customer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="bg-canvas font-sans text-ink antialiased">
        <div className="relative isolate min-h-screen">
          {/* Animated background glow (decoration only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
          >
            <div className="animate-float absolute -top-40 -left-40 h-96 w-96 rounded-full bg-brand-400/15 blur-3xl" />
            <div className="animate-float-slow absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
          </div>

          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}