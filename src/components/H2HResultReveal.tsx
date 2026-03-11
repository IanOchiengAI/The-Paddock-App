import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { H2HChallenge, UserPrediction } from "../types";
import { cn } from "../utils/cn";
import { Swords, Trophy, X, Share2, Check, AlertTriangle } from "lucide-react";

interface H2HResultRevealProps {
  challenge: H2HChallenge;
  currentUserId: string;
  onClose: () => void;
  correctAnswers: Record<string, string>;
}

export const H2HResultReveal: React.FC<H2HResultRevealProps> = ({ 
  challenge, 
  currentUserId, 
  onClose,
  correctAnswers 
}) => {
  const isChallenger = challenge.challenger.userId === currentUserId;
  const me = isChallenger ? challenge.challenger : challenge.opponent;
  const them = isChallenger ? challenge.opponent : challenge.challenger;
  
  const [myScore, setMyScore] = useState(0);
  const [theirScore, setTheirScore] = useState(0);
  const [showBanner, setShowBanner] = useState(false);
  
  const isWinner = challenge.winnerId === currentUserId;
  const isDraw = challenge.winnerId === 'draw';

  useEffect(() => {
    const duration = 1200;
    const steps = 60;
    const interval = duration / steps;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easedProgress = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      
      setMyScore(Math.floor((me.score || 0) * easedProgress));
      setTheirScore(Math.floor((them.score || 0) * easedProgress));
      
      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => setShowBanner(true), 500);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [me.score, them.score]);

  const handleShare = () => {
    const text = isWinner 
      ? `I just beat ${them.displayName} in an F1 prediction battle! ${me.score}pts vs ${them.score}pts at the ${challenge.raceName}. The Paddock 🏁`
      : `${them.displayName} got me this time. But the season isn't over. ${challenge.raceName} rematch incoming. The Paddock 🏁`;
    
    if (navigator.share) {
      navigator.share({ title: 'H2H Battle Result', text });
    } else {
      navigator.clipboard.writeText(text);
      alert("Result copied to clipboard!");
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-black overflow-hidden flex flex-col">
      {/* Top Half - Me */}
      <div className="flex-1 relative flex flex-col items-center justify-center p-8 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{ background: `linear-gradient(to bottom, ${getTeamColor(me.team)}, transparent)` }}
        />
        
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative z-10 flex flex-col items-center"
        >
          <div className="size-24 rounded-full border-4 border-white/10 overflow-hidden bg-gray-800 mb-4">
            <div className="w-full h-full flex items-center justify-center text-white font-black text-4xl">
              {me.displayName?.charAt(0)}
            </div>
          </div>
          <div className="text-white font-black uppercase tracking-widest text-lg mb-2">{me.displayName}</div>
          <div className="text-7xl font-black tabular-nums" style={{ color: getTeamColor(me.team) }}>
            {myScore}
          </div>
        </motion.div>
      </div>

      {/* VS Divider */}
      <div className="h-px w-full bg-white/10 relative z-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-6 py-2 border border-white/10 rounded-full">
          <div className="text-red-600 font-black italic text-2xl">VS</div>
        </div>
      </div>

      {/* Bottom Half - Them */}
      <div className="flex-1 relative flex flex-col items-center justify-center p-8 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{ background: `linear-gradient(to top, ${getTeamColor(them.team)}, transparent)` }}
        />
        
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative z-10 flex flex-col items-center"
        >
          <div className="text-7xl font-black tabular-nums mb-2" style={{ color: getTeamColor(them.team) }}>
            {theirScore}
          </div>
          <div className="text-white font-black uppercase tracking-widest text-lg mb-4">{them.displayName}</div>
          <div className="size-24 rounded-full border-4 border-white/10 overflow-hidden bg-gray-900">
            <div className="w-full h-full flex items-center justify-center text-white font-black text-4xl">
              {them.displayName?.charAt(0)}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Result Banner Overlay */}
      <AnimatePresence>
        {showBanner && (
          <motion.div 
            initial={{ y: 300 }}
            animate={{ y: 0 }}
            className="absolute bottom-0 left-0 right-0 z-50 bg-[#0A0A0A] border-t border-white/10 rounded-t-[32px] p-8 max-h-[70vh] overflow-y-auto"
          >
            <div className="flex flex-col items-center mb-8">
              {isWinner ? (
                <div className="w-full bg-gradient-to-r from-amber-500 to-yellow-300 p-4 rounded-2xl text-black font-black uppercase tracking-[4px] text-center mb-4">
                  Victory ⚔️
                  <div className="text-xs mt-1">+50 XP Earned</div>
                </div>
              ) : isDraw ? (
                <div className="w-full bg-amber-600 p-4 rounded-2xl text-white font-black uppercase tracking-[4px] text-center mb-4">
                  Honours Even 🤝
                  <div className="text-xs mt-1">+25 XP Earned</div>
                </div>
              ) : (
                <div className="w-full bg-red-900 p-4 rounded-2xl text-white font-black uppercase tracking-[4px] text-center mb-4">
                  Defeated 😤
                </div>
              )}

              <h3 className="text-gray-500 font-black uppercase tracking-widest text-[10px] mb-6">Prediction Comparison</h3>
              
              <div className="w-full space-y-1">
                {me.predictions?.map((p, i) => {
                  const theirP = them.predictions?.[i];
                  const isMyCorrect = p.selectedAnswer === correctAnswers[p.questionId];
                  const isTheirCorrect = theirP?.selectedAnswer === correctAnswers[theirP?.questionId || ""];
                  
                  return (
                    <div key={p.questionId} className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-3 border-b border-white/5 last:border-0">
                      <div className="flex flex-col items-end">
                        <div className={cn("text-xs font-bold", isMyCorrect ? "text-emerald-400" : "text-red-400")}>
                          {p.selectedAnswer}
                        </div>
                        {isMyCorrect && <Check size={10} className="text-emerald-400" />}
                      </div>
                      
                      <div className="text-[8px] font-black text-gray-600 uppercase tracking-widest text-center w-16">
                        Q{i + 1}
                      </div>

                      <div className="flex flex-col items-start">
                        <div className={cn("text-xs font-bold", isTheirCorrect ? "text-emerald-400" : "text-red-400")}>
                          {theirP?.selectedAnswer}
                        </div>
                        {isTheirCorrect && <Check size={10} className="text-emerald-400" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={handleShare}
                className="w-full bg-white text-black py-4 rounded-full font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2"
              >
                <Share2 size={18} />
                Share Result
              </button>
              <button 
                onClick={onClose}
                className="w-full text-gray-500 py-4 font-black uppercase tracking-widest text-xs"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

function getTeamColor(team: string | null): string {
  if (!team) return "#333333";
  const colors: Record<string, string> = {
    ferrari: "#E8002D",
    mercedes: "#27F4D2",
    redbull: "#3671C6",
    mclaren: "#FF8000",
    astonmartin: "#229971",
    alpine: "#0093CC",
    williams: "#64C4FF",
    rb: "#6692FF",
    sauber: "#52E252",
    haas: "#B6BABD",
    audi: "#000000"
  };
  return colors[team] || "#333333";
}
