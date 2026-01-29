import type { Metadata } from "next";
import { Inter } from "next/font/google";
import './globals.css';
import Navbar from "../components/Navbar";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StartupBenefits Platform",
  description: "Exclusive SaaS deals for startups and founders",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-slate-950 text-slate-50 min-h-screen flex flex-col`}
      >
        <AuthProvider>
          <Navbar />

          <main className="grow">{children}</main>
        </AuthProvider>
        <footer className="p-6 border-t border-slate-900 text-center text-slate-500 text-xs">
          © 2026 StartupBenefits Assignment
        </footer>
      </body>
    </html>
  );
}
