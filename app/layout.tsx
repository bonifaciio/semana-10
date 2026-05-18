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
  title: "Rick and Morty Explorer",
  description: "Explore the Rick and Morty universe, characters, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-gray-950 text-gray-100 flex flex-col font-sans`}
      >
        <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-gray-950/80 backdrop-blur supports-[backdrop-filter]:bg-gray-950/60">
          <div className="container mx-auto flex h-16 items-center px-4 justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-green-400 hover:text-green-300 transition-colors">
              <span className="text-2xl">🥒</span> R&M Explorer
            </Link>
            <nav className="flex gap-6">
              <Link href="/" className="text-sm font-medium hover:text-green-400 transition-colors">
                Characters
              </Link>
              <Link href="/search" className="text-sm font-medium hover:text-green-400 transition-colors">
                Search
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 container mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="border-t border-gray-800 py-6 text-center text-sm text-gray-400">
          <p>Built with Next.js App Router for Rick and Morty API</p>
        </footer>
      </body>
    </html>
  );
}
