"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { getDeals } from "../../lib/api";

interface Deal {
  _id: string;
  title: string;
  partnerName: string;
  category: string;
  isLocked: boolean;
  description: string;
}
export default function Dealspage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const data = await getDeals();
        setDeals(data);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchDeals();
  }, []);
  if (loading)
    return (
      <div className="flex justify-center items-center min-h-[60vh] text-slate-500">
        Loading available benefits...
      </div>
    );
  if (error)
    return (
      <div className="text-center mt-20 text-red-400">
        {" "}
        Failed to Load Deals...
      </div>
    );
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-3xl font-bold text-slate-100">
          {" "}
          Startup Benefits{" "}
        </h1>
        <p className="text-slate-400 mt-2">
          Exclusive offers for our Ecosystem.
        </p>
      </header>
      {deals.length === 0 && (
        <div className="p-12 border border-dashed border-slate-800 rounded-lg text-center text-slate-500">
          No deals available at the moment.
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {deals.map((deal) => (
          <Link key={deal._id} href={`/deals/${deal._id}`}>
            <motion.div
              whileHover={{ y: -4 }}
              className="group relative h-full p-6 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors"
            >
              <span className="text-[10px] uppercase tracking-widest font-bold text-blue-500">
                {deal.category}
              </span>
              <h2 className="text-xl font-semibold text-slate-100 mt-2 group-hover:text-white">
                {deal.title}
              </h2>
              <p className="text-sm text-slate-400 mt-1">{deal.partnerName}</p>
              <p className="text-sm text-slate-500 mt-4">{deal.description}</p>
              <div className="mt-6 flex items-center justify-between">
                {deal.isLocked ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-500 bg-amber-500/10 px-2 py-1 rounded">
                    <svg
                      className="w-3 h-3"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Locked
                  </span>
                ) : (
                  <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">
                    Public
                  </span>
                )}
                <span className="text-slate-600 group-hover:text-slate-300 text-sm transition-colors">
                  View Details →
                </span>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
