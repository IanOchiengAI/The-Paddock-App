import React from "react";
import { motion } from "motion/react";
import { H2HChallenge, H2HParticipant } from "../types";
import { cn } from "../utils/cn";
import { Share2, Swords, Trophy, AlertCircle, RefreshCw } from "lucide-react";

interface H2HBattleCardProps {
  challenge: H2HChallenge;
  currentUserId: string;
  onShare: (challenge: H2HChallenge) => void;
  onPredict: () => void;
  onRematch?: (challenge: H2HChallenge) => void;
}

export const H2HBattleCard: React.FC<H2HBattleCardProps> = ({ 
  challenge, 
  currentUserId, 
  onShare, 
  onPredict,
  onRematch 
}) => {
  const isChallenger = challenge.challenger.userId === currentUserId;
  const me = isChallenger ? challenge.challenger : challenge.opponent;
  const them = isChallenger ? challenge.opponent : challenge.challenger;
  
  const status = challenge.status;
  const isWinner = challenge.winnerId === currentUserId;
  const isDraw = challenge.winnerId === 'draw';
  const isLoser = challenge.winnerId && challenge.winnerId !== currentUserId && challenge.winnerId !== 'draw';

  const getStatusColor = () => {
    if (status === 'completed') {
      if (isWinner) return "bg-[#001A00] border-emerald-500/30";
      if (isLoser) return "bg-[#1A0000] border-red-500/30";
      if (isDraw) return "bg-[#1A1400] border-amber-500/30";
    }
    if (status === 'active' && !me.predictions) return "bg-[#1A1A1A] border-red-500 pulsing-border";
    return "bg-[#1A1A1A] border-white/10";
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "w-full rounded-2xl border p-4 mb-4 transition-all overflow-hidden",
        getStatusColor()
      )}
    >
      {/* Result Header */}
      {status === 'completed' && (
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/5">
          <div className={cn(
            "text-[10px] font-black uppercase tracking-[3px]",
            isWinner ? "text-emerald-400" : isLoser ? "text-red-400" : "text-amber-400"
          )}>
            {isWinner ? "Victory ⚔️" : isLoser ? "Defeated 😤" : "Draw 🤝"}
          </div>
          <div className="text-[10px] font-bold text-gray-500 uppercase">
            {challenge.raceName}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
        {/* Me */}
        <div className="flex flex-col items-center gap-2 flex-1">
          <div className="relative">
            <div className="size-12 rounded-full border-2 border-white/10 overflow-hidden bg-gray-800">
              {/* Placeholder for avatar */}
              <div className="w-full h-full flex items-center justify-center text-white font-black text-lg">
                {me.displayName?.charAt(0)}
              </div>
            </div>
            <div 
              className="absolute -bottom-1 -right-1 size-4 rounded-full border-2 border-black"
              style={{ backgroundColor: getTeamColor(me.team) }}
            />
          </div>
          <div className="text-xs font-black text-white truncate w-full text-center">
            {me.displayName}
          </div>
          {status === 'completed' && (
            <div className={cn(
              "text-2xl font-black",
              isWinner ? "text-emerald-400" : "text-white"
            )}>
              {me.score}
            </div>
          )}
        </div>

        {/* VS Center */}
        <div className="flex flex-col items-center gap-1 px-2">
          <div className="text-red-600 font-black text-xl italic tracking-tighter">VS</div>
          {status === 'pending' ? (
            <div className="flex flex-col items-center">
              <div className="text-[10px] font-mono text-red-500 border border-red-500/30 px-2 py-0.5 rounded-full mb-1">
                {challenge.code}
              </div>
              <div className="text-[8px] text-gray-500 uppercase font-bold text-center">
                Waiting...
              </div>
            </div>
          ) : (
            <div className="text-[10px] text-gray-500 font-bold uppercase text-center leading-tight">
              {challenge.raceName}
            </div>
          )}
        </div>

        {/* Opponent */}
        <div className="flex flex-col items-center gap-2 flex-1">
          <div className="relative">
            <div className="size-12 rounded-full border-2 border-white/10 overflow-hidden bg-gray-900 flex items-center justify-center">
              {them.userId ? (
                <div className="w-full h-full flex items-center justify-center text-white font-black text-lg">
                  {them.displayName?.charAt(0)}
                </div>
              ) : (
                <span className="text-gray-600 font-black text-xl">?</span>
              )}
            </div>
            {them.userId && (
              <div 
                className="absolute -bottom-1 -right-1 size-4 rounded-full border-2 border-black"
                style={{ backgroundColor: getTeamColor(them.team) }}
              />
            )}
          </div>
          <div className="text-xs font-black text-gray-400 truncate w-full text-center">
            {them.displayName || "Waiting..."}
          </div>
          {status === 'completed' && (
            <div className={cn(
              "text-2xl font-black",
              isLoser ? "text-emerald-400" : "text-white"
            )}>
              {them.score}
            </div>
          )}
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-4 pt-3 border-t border-white/5 flex flex-col gap-3">
        {challenge.taunt && (
          <div className="text-[11px] text-gray-500 italic text-center px-4">
            "{challenge.taunt}"
          </div>
        )}

        {status === 'pending' && (
          <button 
            onClick={() => onShare(challenge)}
            className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 py-2 rounded-lg text-white text-[10px] font-black uppercase tracking-widest transition-all"
          >
            <Share2 size={14} />
            Share Challenge
          </button>
        )}

        {status === 'active' && (
          <div className="flex flex-col gap-2">
            {!me.predictions ? (
              <button 
                onClick={onPredict}
                className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 py-2 rounded-lg text-white text-[10px] font-black uppercase tracking-widest transition-all"
              >
                <Swords size={14} />
                Make Predictions!
              </button>
            ) : (
              <div className="text-center text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                {them.predictions ? "Both locked in — Race on! 🏁" : "Waiting for their predictions..."}
              </div>
            )}
          </div>
        )}

        {status === 'completed' && onRematch && (
          <button 
            onClick={() => onRematch(challenge)}
            className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 py-2 rounded-lg text-white text-[10px] font-black uppercase tracking-widest transition-all"
          >
            <RefreshCw size={14} />
            Rematch
          </button>
        )}
      </div>
    </motion.div>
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
