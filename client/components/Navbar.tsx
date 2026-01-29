"use client";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="flex justify-between items-center p-6 border-b border-slate-800 bg-slate-950 text-white">
      <div className="text-xl font-bold tracking-tight">
        <Link href="/">StartupBenefits</Link>
      </div>

      <div className="flex gap-6 items-center text-sm font-medium">
        <Link href="/" className="hover:text-blue-400 transition-colors">
          Home
        </Link>
        <Link href="/deals" className="hover:text-blue-400 transition-colors">
          Deals
        </Link>

        {/* 7.3: Auth-Aware Logic */}
        {user ? (
          <>
            <Link
              href="/dashboard"
              className="hover:text-blue-400 transition-colors"
            >
              Dashboard
            </Link>
            <div className="flex gap-4 ml-4 border-l border-slate-700 pl-4">
              <button
                onClick={logout}
                className="text-slate-400 hover:text-white transition-colors"
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <div className="flex gap-4 ml-4 border-l  border-slate-700 pl-4">
            <Link
              href="/auth/login"
              className="hover:text-blue-400 transition-colors py-2"
            >
              Login
            </Link>
            <Link
              href="/auth/register"
              className="bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-700 transition-all"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
