import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Scheme Finder App",
  description: "Find government and private sector schemes you're eligible for",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <div className="min-h-screen flex flex-col">
          <header className="bg-blue-600 text-white py-6 shadow-md">
            <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold">Scheme Finder</h1>
                <p className="text-blue-100 mt-2">Find government &amp; private schemes you&apos;re eligible for</p>
              </div>
              <nav className="flex gap-4">
                <Link href="/" className="hover:text-blue-200 transition font-medium">
                  🏠 Home
                </Link>
                <Link href="/admin" className="hover:text-blue-200 transition font-medium text-sm bg-blue-700 px-3 py-1 rounded">
                  ⚙️ Admin
                </Link>
              </nav>
            </div>
          </header>
          <main className="flex-1">
            {children}
          </main>
          <footer className="bg-gray-800 text-gray-300 py-6 mt-12">
            <div className="max-w-6xl mx-auto px-4 text-center">
              <p>&copy; 2026 Scheme Finder App. All rights reserved.</p>
              <p className="text-sm text-gray-400 mt-2">✨ Search • Filter • Track • Apply</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
