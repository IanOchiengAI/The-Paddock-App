import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { PaddyAvatar } from "./PaddyAvatar";
import { callPaddy, buildPaddyContext } from "../services/paddyService";

interface PaddyBriefingProps {
  raceName: string;
  onOpenChat: (msg?: string) => void;
}

export const PaddyBriefing: React.FC<PaddyBriefingProps> = ({ raceName, onOpenChat }) => {
  const [briefing, setBriefing] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBriefing = async () => {
      try {
        const context = buildPaddyContext();
        const prompt = `${context}\n\nGive me a short, opinionated pre-race briefing for the ${raceName}. Mention one key technical factor.`;
        const response = await callPaddy(prompt);
        setBriefing(response);
      } catch (error) {
        console.error("Paddy briefing error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBriefing();
  }, [raceName]);

  if (loading) return (
    <div className="bg-[#1A0000] border border-brand/20 rounded-2xl p-4 flex gap-4 animate-pulse">
      <div className="size-10 bg-white/5 rounded-full shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-2 bg-white/5 rounded w-1/4" />
        <div className="h-2 bg-white/5 rounded w-full" />
        <div className="h-2 bg-white/5 rounded w-3/4" />
      </div>
    </div>
  );

  if (!briefing) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#1A0000] border border-brand/20 rounded-2xl p-4 flex gap-4 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-brand" />
      <PaddyAvatar size={40} className="shrink-0 mt-1" />
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-black text-brand uppercase tracking-widest">Paddy's Briefing 🎧</span>
          <button 
            onClick={() => onOpenChat("Tell me more about the strategy for this race.")}
            className="text-[8px] font-black text-gray-500 uppercase hover:text-white transition-colors"
          >
            Ask Follow-up
          </button>
        </div>
        <p className="text-xs text-white leading-relaxed italic">"{briefing}"</p>
      </div>
    </motion.div>
  );
};
