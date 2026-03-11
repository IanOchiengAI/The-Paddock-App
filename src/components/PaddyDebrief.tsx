import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { PaddyAvatar } from "./PaddyAvatar";
import { callPaddy, buildPaddyContext } from "../services/paddyService";

interface PaddyDebriefProps {
  raceName: string;
  points: number;
  onOpenChat: (msg?: string) => void;
}

export const PaddyDebrief: React.FC<PaddyDebriefProps> = ({ raceName, points, onOpenChat }) => {
  const [debrief, setDebrief] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDebrief = async () => {
      try {
        const context = buildPaddyContext();
        const prompt = `${context}\n\nSummarize the ${raceName} results and my performance (${points} points). Be sharp and concise. Mention one standout driver.`;
        const response = await callPaddy(prompt);
        setDebrief(response);
      } catch (error) {
        console.error("Paddy debrief error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDebrief();
  }, [raceName, points]);

  if (loading) return (
    <div className="bg-[#1A0000] border border-brand/20 rounded-2xl p-6 flex gap-4 animate-pulse">
      <div className="size-12 bg-white/5 rounded-full shrink-0" />
      <div className="flex-1 space-y-3">
        <div className="h-3 bg-white/5 rounded w-1/4" />
        <div className="h-3 bg-white/5 rounded w-full" />
        <div className="h-3 bg-white/5 rounded w-3/4" />
      </div>
    </div>
  );

  if (!debrief) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-[#1A0000] border border-brand/20 rounded-3xl p-6 flex gap-6 relative overflow-hidden shadow-2xl shadow-brand/10"
    >
      <div className="absolute top-0 left-0 w-2 h-full bg-brand" />
      <PaddyAvatar size={64} className="shrink-0 mt-1" />
      <div className="flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-black text-brand uppercase tracking-widest">Post-Race Debrief 🎧</span>
          <button 
            onClick={() => onOpenChat("What went wrong with my strategy?")}
            className="text-[10px] font-black text-gray-500 uppercase hover:text-white transition-colors"
          >
            Ask Paddy
          </button>
        </div>
        <p className="text-sm text-white leading-relaxed italic font-medium">"{debrief}"</p>
      </div>
    </motion.div>
  );
};
