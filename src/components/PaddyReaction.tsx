import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { PaddyAvatar } from "./PaddyAvatar";
import { callPaddy, buildPaddyContext } from "../services/paddyService";

interface PaddyReactionProps {
  predictions: any[];
  onOpenChat: (msg?: string) => void;
}

export const PaddyReaction: React.FC<PaddyReactionProps> = ({ predictions, onOpenChat }) => {
  const [reaction, setReaction] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReaction = async () => {
      try {
        const context = buildPaddyContext();
        const prompt = `${context}\n\nReact to my prediction choices for this race. Be opinionated but data-backed. Keep it under 3 sentences. At the very end of your response, add either [SENTIMENT: POSITIVE] or [SENTIMENT: SKEPTICAL] based on your overall take.`;
        const response = await callPaddy(prompt);
        
        if (response) {
          const sentimentMatch = response.match(/\[SENTIMENT: (POSITIVE|SKEPTICAL)\]/);
          const sentiment = sentimentMatch ? sentimentMatch[1] : "POSITIVE";
          const cleanResponse = response.replace(/\[SENTIMENT: (POSITIVE|SKEPTICAL)\]/, "").trim();
          
          setReaction(cleanResponse);
          
          // Store sentiment for this race round
          const nextRace = JSON.parse(localStorage.getItem('paddock_next_race') || '{}');
          const raceId = `${nextRace.season}-${nextRace.round}`;
          localStorage.setItem(`paddock_paddy_sentiment_${raceId}`, sentiment);
        }
      } catch (error) {
        console.error("Paddy reaction error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReaction();
  }, [predictions]);

  if (loading) return (
    <div className="bg-[#1A0000] border border-brand/20 rounded-2xl p-4 flex gap-4 animate-pulse">
      <div className="size-10 bg-white/5 rounded-full shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-2 bg-white/5 rounded w-1/4" />
        <div className="h-2 bg-white/5 rounded w-full" />
      </div>
    </div>
  );

  if (!reaction) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-[#1A0000] border border-brand/20 rounded-2xl p-4 flex gap-4 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-brand" />
      <PaddyAvatar size={40} className="shrink-0 mt-1" />
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-black text-brand uppercase tracking-widest">Paddy's Take 🎧</span>
          <button 
            onClick={() => onOpenChat("Why do you think my picks are risky?")}
            className="text-[8px] font-black text-gray-500 uppercase hover:text-white transition-colors"
          >
            Defend My Picks
          </button>
        </div>
        <p className="text-xs text-white leading-relaxed italic">"{reaction}"</p>
      </div>
    </motion.div>
  );
};
