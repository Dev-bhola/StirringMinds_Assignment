"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getMyClaims } from "@/lib/api";
import { motion } from "framer-motion";

interface Claim {
  _id: string;
  status: string;
  createdAt: string;
  dealId: {
    title: string;
    partnerName: string;
    isLocked: boolean;
  };
}

export default function DashboardPage() {
  const { user, token, loading: authLoading } = useAuth();
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      getMyClaims(token)
        .then(setClaims)
        .finally(() => setLoading(false));
    }
  }, [token]);

  if (authLoading || loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] text-slate-500 font-medium italic">
        Loading your workspace...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <motion.section
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-12 p-8 bg-slate-900/50 border border-slate-800 rounded-2xl backdrop-blur-sm"
      >
        <h1 className="text-[10px] font-bold uppercase tracking-widest text-blue-500">
          Account Overview
        </h1>
        <p className="text-2xl font-bold mt-2 text-white">{user?.email}</p>
        <div className="mt-4 flex items-center gap-3">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold border ${
              user?.isVerified
                ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                : "bg-slate-800 text-slate-400 border-slate-700"
            }`}
          >
            {user?.isVerified ? "Verified Startup" : "Standard Account"}
          </span>
        </div>
      </motion.section>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Your Claimed Benefits</h2>
        <span className="text-xs text-slate-500 font-medium">
          {claims.length} deals total
        </span>
      </div>

      {claims.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-24 border border-dashed border-slate-800 rounded-2xl bg-slate-900/10"
        >
          <p className="text-slate-500">
            You haven't claimed any benefits yet.
          </p>
        </motion.div>
      ) : (
        <div className="grid gap-4">
          {claims.map((claim, index) => (
            <motion.div
              key={claim._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{
                scale: 1.005,
                backgroundColor: "rgba(30, 41, 59, 0.4)",
              }}
              className="flex items-center justify-between p-6 bg-slate-900/30 border border-slate-800 rounded-xl transition-all"
            >
              <div>
                <h3 className="font-bold text-slate-100">
                  {claim.dealId.title}
                </h3>
                <p className="text-sm text-slate-500 font-medium">
                  {claim.dealId.partnerName}
                </p>
              </div>

              <div className="text-right">
                <span
                  className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded tracking-tight ${
                    claim.status === "approved"
                      ? "bg-emerald-500/10 text-emerald-500"
                      : "bg-amber-500/10 text-amber-500"
                  }`}
                >
                  {claim.status}
                </span>
                <p className="text-[10px] text-slate-600 mt-2 font-medium">
                  {new Date(claim.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
