"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { getDealById, claimDeal } from "../../../lib/api";
import { useAuth } from "@/context/AuthContext";

interface Deal {
  _id: string;
  title: string;
  partnerName: string;
  category: string;
  isLocked: boolean;
  description: string;
  eligibilityText?: string;
}

export default function DealDetailspage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, token } = useAuth();

  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [isClaiming, setIsClaiming] = useState(false);
  const [claimStatus, setClaimStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );
  const [feedbackMsg, setFeedbackMsg] = useState("");

  useEffect(() => {
    if (!id) return;
    const fetchDeals = async () => {
      try {
        const data = await getDealById(id as string);
        setDeal(data);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchDeals();
  }, [id]);

  const handleClaim = async () => {
    if (!user || !token) {
      router.push("/auth/login");
      return;
    }

    setFeedbackMsg("");
    setIsClaiming(true);

    try {
      await claimDeal(id as string, token);
      setClaimStatus("success");
      setFeedbackMsg("Deal claimed successfully! Check your dashboard.");
    } catch (err: any) {
      const status = err.response?.status;
      setClaimStatus("error");

      if (status === 400) setFeedbackMsg("You have already claimed this deal.");
      else if (status === 403)
        setFeedbackMsg("Your startup is not verified for this deal.");
      else if (status === 401) router.push("/auth/login");
      else setFeedbackMsg("Failed to claim. Please try again later.");
    } finally {
      setIsClaiming(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-[60vh] text-slate-500 font-medium">
        Loading details...
      </div>
    );

  if (error || !deal)
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2 className="text-xl text-slate-200">Deal not found</h2>
        <button
          onClick={() => router.push("/deals")}
          className="mt-4 text-blue-500 hover:underline"
        >
          Back to all deals
        </button>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-8 md:p-12 bg-slate-900/40 border border-slate-800 rounded-2xl backdrop-blur-sm"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-bold text-blue-500 bg-blue-500/10 px-2.5 py-1 rounded">
              {deal.category}
            </span>
            <h1 className="text-4xl font-bold text-white mt-4">{deal.title}</h1>
            <p className="text-xl text-slate-400 mt-1">
              Partnered with {deal.partnerName}
            </p>
          </div>
          <div className="shrink-0">
            {deal.isLocked ? (
              <div className="flex items-center gap-2 text-amber-500 bg-amber-500/10 px-4 py-2 rounded-full border border-amber-500/20 text-sm font-medium">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                    clipRule="evenodd"
                  />
                </svg>
                Verification Required
              </div>
            ) : (
              <div className="flex items-center gap-2 text-emerald-500 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20 text-sm font-medium">
                Public Access
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8 border-t border-slate-800 pt-8 mt-8">
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Description
            </h3>
            <p className="mt-2 text-slate-300 leading-relaxed">
              {deal.description}
            </p>
          </div>

          {deal.eligibilityText && (
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Eligibility
              </h3>
              <p className="mt-2 text-slate-400">{deal.eligibilityText}</p>
            </div>
          )}

          <div className="pt-6">
            <AnimatePresence>
              {feedbackMsg && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`mb-4 text-sm font-medium ${claimStatus === "success" ? "text-emerald-400" : "text-amber-400"}`}
                >
                  {feedbackMsg}
                </motion.div>
              )}
            </AnimatePresence>

            {deal.isLocked && !user?.isVerified ? (
              <div className="space-y-4">
                <button
                  disabled
                  className="w-full md:w-auto bg-slate-800 text-slate-500 cursor-not-allowed px-10 py-4 rounded-xl font-bold border border-slate-700"
                >
                  Locked
                </button>
                <p className="text-sm text-slate-500 italic">
                  Complete startup verification in your dashboard to unlock this
                  benefit.
                </p>
              </div>
            ) : (
              <motion.button
                whileHover={claimStatus !== "success" ? { scale: 1.02 } : {}}
                whileTap={claimStatus !== "success" ? { scale: 0.98 } : {}}
                onClick={handleClaim}
                disabled={isClaiming || claimStatus === "success"}
                className={`w-full md:w-auto px-10 py-4 rounded-xl font-bold transition-all shadow-lg ${
                  claimStatus === "success"
                    ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 cursor-default"
                    : "bg-white text-black hover:bg-slate-200"
                } disabled:opacity-70`}
              >
                {isClaiming
                  ? "Processing..."
                  : claimStatus === "success"
                    ? "✓ Deal Claimed"
                    : "Claim Deal"}
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
