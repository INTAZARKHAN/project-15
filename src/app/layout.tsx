import "./globals.css";
import type { ReactNode } from "react";
import Navbar from "../components/Navbar";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-r from-blue-50 to-blue-100 text-gray-900">
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="container mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="p-4 bg-blue-600 text-white text-center mt-10 rounded-t-lg shadow-md">
          © 2025 My Shining Website ✨
        </footer>
      </body>
    </html>
  );
}
