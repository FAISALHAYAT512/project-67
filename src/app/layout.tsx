// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tesla Innovations",
  description: "A Next.js project showcasing Tesla innovations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head />
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-black text-white p-4 shadow-md">
          <nav className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold text-red-500">TESLA</h1>
            <div className="space-x-6">
              <a href="/" className="hover:underline">Home</a>
              <a href="/innovations" className="hover:underline">Innovations</a>
              <a href="/contact" className="hover:underline">Contact</a>
            </div>
          </nav>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="bg-black text-white text-center p-4 mt-10">
          © 2025 Tesla Innovations Project
        </footer>
      </body>
    </html>
  );
}
