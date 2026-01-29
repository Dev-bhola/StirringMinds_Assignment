"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-3xl"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-white via-slate-300 to-slate-500 bg-clip-text text-transparent">
          Exclusive SaaS Benefits
        </h1>
        <h2 className="text-xl md:text-2xl text-slate-400 mb-8">
          Build for early-stage startups and small teams
        </h2>

        <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Early-stage startups often struggle to afford premium SaaS tools. This
          platform brings together curated benefits on cloud services, marketing
          tools, analytics, productivity sofware- all in one place.
        </p>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/deals"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-full transition-all shadow-lg shadow-blue-500/20"
          >
            Explore Available Deals
          </Link>
          <Link
            href="/auth/register"
            className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-8 py-4 rounded-full border border-slate-700 transition-all"
          >
            Create an Account
          </Link>
        </motion.div>
        <p className="text-sm text-slate-500 mt-6">
          Some deals are public. Others require startup verification.
        </p>
      </motion.div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 blur-[160px] rounded-full -z-10" />
    </div>
  );
}
