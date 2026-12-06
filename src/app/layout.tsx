import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ROG Health — Patient Enquiry",
  description:
    "Book a consultation with ROG Health. Share your symptoms and a preferred time, and the care team will get back to you.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <header className="bg-teal-800 text-white">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-lg font-bold tracking-tight">
              ROG Health
            </Link>
            <nav className="flex gap-1 text-sm font-medium">
              <Link
                href="/"
                className="rounded-md px-3 py-1.5 hover:bg-teal-700"
              >
                Patient Enquiry
              </Link>
              <Link
                href="/admin"
                className="rounded-md px-3 py-1.5 hover:bg-teal-700"
              >
                Admin
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">
          {children}
        </main>
        <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">
          ROG Health — AI health companion. For emergencies, call your local
          emergency number.
        </footer>
      </body>
    </html>
  );
}
