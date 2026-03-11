import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp, Check, X, HelpCircle, Zap, Info, Share2, Award } from "lucide-react";
import { cn } from "../utils/cn";
import { Rumour, RumourCategory, RumourStatus, RumourReliability } from "../types";
import { usePaddockStore } from "../hooks/usePaddockStore";
import { SEED_RUMOURS } from "../data/sillySeason";
import { F1_TEAMS } from "../constants";

const RELIABILITY_CONFIG: Record<RumourReliability, { label: string, color: string, desc: string }> = {
  whisper: { label: "WHISPER", color: "#555555", desc: "🔇 Unverified — social media speculation only" },
  paddock: { label: "PADDOCK", color: "#F5A623", desc: "👂 Paddock source — treat with cautious interest" },
  credible: { label: "CREDIBLE", color: "#FF8800", desc: "📰 Credible journalist — this has weight" },
  confirmed: { label: "CONFIRMED", color: "#00C851", desc: "✅ CONFIRMED — voting closed" },
  denied: { label: "DENIED", color: "#FF4444", desc: "❌ OFFICIALLY DENIED — voting closed" }
};

const CATEGORY_LABELS: Record<RumourCategory, string> = {
  driver_move: "Driver Move",
  contract_ext: "Contracts",
  team_politics: "Team Politics",
  technical: "Technical",
  commercial: "Commercial",
  new_team: "New Team",
  engine_deal: "Engine Deal"
};

export const SillySeasonBoard = ({ onBack }: { onBack?: () => void }) => {
  const { stats, saveRumourVote, resolveRumour } = usePaddockStore();
  const [activeFilter, setActiveFilter] = useState<RumourCategory | "all">("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [rumours, setRumours] = useState<Rumour[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("paddock_silly_season_rumours");
    if (saved) {
      setRumours(JSON.parse(saved));
    } else {
      setRumours(SEED_RUMOURS);
      localStorage.setItem("paddock_silly_season_rumours", JSON.stringify(SEED_RUMOURS));
    }
  }, []);

  const filteredRumours = useMemo(() => {
    let list = rumours;
    if (activeFilter !== "all") {
      list = list.filter(r => r.category === activeFilter);
    }

    return list.sort((a, b) => {
      // 1. Active vs Resolved
      if (a.status === "active" && b.status !== "active") return -1;
      if (a.status !== "active" && b.status === "active") return 1;

      if (a.status === "active" && b.status === "active") {
        const aVoted = !!stats.sillySeasonVotes?.[a.id];
        const bVoted = !!stats.sillySeasonVotes?.[b.id];
        if (!aVoted && bVoted) return -1;
        if (aVoted && !bVoted) return 1;
      }

      // 2. Recently resolved
      if (a.resolutionDate && b.resolutionDate) {
        return new Date(b.resolutionDate).getTime() - new Date(a.resolutionDate).getTime();
      }

      return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
    });
  }, [rumours, activeFilter, stats.sillySeasonVotes]);

  const getSeasonStatus = () => {
    const month = new Date().getMonth(); // 0-indexed
    if (month <= 1) return "🔥 Silly Season is heating up";
    if (month >= 4 && month <= 7) return "👀 Rumour mill in full swing";
    if (month >= 8 && month <= 10) return "🚨 Contracts season — everything is in play";
    if (month === 11) return "📋 Season resolved — final scores calculated";
    return "📰 Paddock whispers continue...";
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          {onBack && (
            <button 
              onClick={onBack}
              className="size-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              <ChevronDown className="rotate-90" size={20} />
            </button>
          )}
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black italic uppercase">
                Silly Season <span className="text-xl">🗞️</span>
              </h2>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="px-2 py-0.5 bg-brand/10 border border-brand/20 rounded-full">
                <span className="text-[8px] font-black uppercase tracking-widest text-brand">
                  {getSeasonStatus()}
                </span>
              </div>
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-500 font-bold uppercase tracking-tight">
          Vote on paddock rumours. Earn points when you're right.
        </p>
      </div>

      {/* User Stats Bar */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
          <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Votes Cast</p>
          <p className="text-lg font-black text-white">{stats.sillySeasonStats?.totalVotes || 0}</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
          <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Correct</p>
          <p className="text-lg font-black text-emerald-500">{stats.sillySeasonStats?.correctVotes || 0}</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
          <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">XP Earned</p>
          <p className="text-lg font-black text-amber-500">{stats.sillySeasonStats?.xpEarned || 0}</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 pb-2">
        <FilterPill label="All" active={activeFilter === "all"} onClick={() => setActiveFilter("all")} />
        {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
          <FilterPill 
            key={key} 
            label={label} 
            active={activeFilter === key} 
            onClick={() => setActiveFilter(key as RumourCategory)} 
          />
        ))}
      </div>

      {/* Rumour List */}
      <div className="flex flex-col gap-3 pb-24">
        {filteredRumours.map(rumour => (
          <RumourCard 
            key={rumour.id} 
            rumour={rumour} 
            isExpanded={expandedId === rumour.id}
            onToggle={() => setExpandedId(expandedId === rumour.id ? null : rumour.id)}
            userVote={stats.sillySeasonVotes?.[rumour.id]}
            onVote={(vote) => saveRumourVote(rumour.id, vote)}
          />
        ))}
      </div>
    </div>
  );
};

const FilterPill: React.FC<{ label: string, active: boolean, onClick: () => void }> = ({ label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={cn(
      "px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap",
      active ? "bg-brand text-white" : "border border-white/10 text-gray-500 hover:border-white/20"
    )}
  >
    {label}
  </button>
);

const RumourCard: React.FC<{ 
  rumour: Rumour, 
  isExpanded: boolean, 
  onToggle: () => void,
  userVote?: any,
  onVote: (vote: "true" | "false" | "tooEarly") => void
}> = ({ 
  rumour, 
  isExpanded, 
  onToggle, 
  userVote, 
  onVote 
}) => {
  const reliability = RELIABILITY_CONFIG[rumour.reliability];
  const isVoted = !!userVote;
  const isResolved = rumour.status !== "active";

  const communityTotal = rumour.communityVotes.true + rumour.communityVotes.false + rumour.communityVotes.tooEarly;
  const truePercent = Math.round((rumour.communityVotes.true / communityTotal) * 100) || 0;
  const falsePercent = Math.round((rumour.communityVotes.false / communityTotal) * 100) || 0;
  const earlyPercent = 100 - truePercent - falsePercent;

  const subjects = [rumour.subjects.driver, rumour.subjects.fromTeam, rumour.subjects.toTeam].filter(Boolean);

  return (
    <motion.div 
      layout
      className={cn(
        "border rounded-2xl overflow-hidden transition-all",
        isExpanded ? "border-white/20" : "border-white/10",
        rumour.status === "confirmed" ? "bg-emerald-950/20 border-emerald-500/30" :
        rumour.status === "denied" ? "bg-red-950/20 border-red-500/30" :
        rumour.status === "expired" ? "opacity-60 bg-white/5" :
        isVoted ? "opacity-85 bg-white/5" : "bg-white/5"
      )}
    >
      {/* Collapsed State */}
      <div 
        className="p-4 flex items-center gap-4 cursor-pointer"
        onClick={onToggle}
      >
        {/* Reliability Dot */}
        <div className="relative">
          <div 
            className={cn(
              "size-2.5 rounded-full",
              rumour.reliability === "whisper" && "animate-pulse"
            )}
            style={{ backgroundColor: reliability.color }}
          />
        </div>

        {/* Center Content */}
        <div className="flex-1 min-w-0">
          <h4 className="text-[15px] font-bold text-white leading-tight mb-2 line-clamp-2">
            {rumour.headline}
          </h4>
          <div className="flex flex-wrap gap-1.5 items-center">
            {subjects.map((s, i) => (
              <span 
                key={i} 
                className="px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest bg-white/10 text-gray-400"
              >
                {s}
              </span>
            ))}
            <span className="text-[9px] text-gray-600 font-bold uppercase ml-1">
              {new Date(rumour.dateAdded).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </span>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col items-end gap-2">
          {(isVoted || communityTotal > 0) && !isExpanded && (
            <div className="w-12 h-1.5 bg-white/10 rounded-full overflow-hidden flex">
              <div className="h-full bg-emerald-500" style={{ width: `${truePercent}%` }} />
              <div className="h-full bg-red-500" style={{ width: `${falsePercent}%` }} />
            </div>
          )}
          <div className="flex items-center gap-2">
            {!isResolved && (
              <div className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 rounded-md flex items-center gap-1">
                <Zap size={8} className="text-amber-500 fill-amber-500" />
                <span className="text-[8px] font-black text-amber-500">+{rumour.xpReward} XP</span>
              </div>
            )}
            {isExpanded ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
          </div>
        </div>
      </div>

      {/* Expanded State */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            {/* Reliability Banner */}
            <div 
              className="px-4 py-2 flex items-center gap-2"
              style={{ backgroundColor: `${reliability.color}20` }}
            >
              <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: reliability.color }}>
                {reliability.desc}
              </span>
            </div>

            <div className="p-4 space-y-6">
              <div className="space-y-3">
                <p className="text-sm text-gray-400 leading-relaxed">
                  {rumour.summary}
                </p>

                {/* Subjects Section */}
                {rumour.category === "driver_move" && rumour.subjects.driver && (
                  <div className="flex items-center gap-4 py-4 border-y border-white/5">
                    <div className="flex items-center gap-2">
                      <div className="size-8 rounded-full bg-brand flex items-center justify-center text-[10px] font-black text-white">
                        {rumour.subjects.driver.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-xs font-black uppercase text-white">{rumour.subjects.driver}</span>
                    </div>
                    <div className="h-px flex-1 bg-white/10 relative">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-dark-bg px-2">
                        <ChevronDown size={12} className="text-gray-500 -rotate-90" />
                      </div>
                    </div>
                    <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                      <span className="text-xs font-black uppercase text-gray-400">{rumour.subjects.toTeam || "???"}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Paddy's Take */}
              <div className="bg-[#0D0000] border-l-4 border-brand p-4 rounded-r-xl">
                <p className="text-[10px] font-black text-brand uppercase tracking-widest mb-2 flex items-center gap-1">
                  Paddy <span className="text-xs">🎧</span>
                </p>
                <p className="text-xs text-gray-300 italic leading-relaxed">
                  "{rumour.paddyTake}"
                </p>
              </div>

              {/* Community Vote Bar */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-500">Community Verdict</h5>
                  <span className="text-[9px] text-gray-600 font-bold uppercase">Based on {communityTotal.toLocaleString()} votes</span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden flex">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${truePercent}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="h-full bg-emerald-500"
                  />
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${falsePercent}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="h-full bg-red-500"
                  />
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${earlyPercent}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="h-full bg-gray-600"
                  />
                </div>
                <div className="flex justify-between text-[9px] font-black uppercase tracking-widest">
                  <span className="text-emerald-500">{truePercent}% True</span>
                  <span className="text-red-500">{falsePercent}% False</span>
                  <span className="text-gray-500">{earlyPercent}% Too Early</span>
                </div>
              </div>

              {/* User Vote Section */}
              <div className="space-y-3">
                {!isVoted && !isResolved ? (
                  <div className="flex flex-col gap-2">
                    <VoteButton 
                      label="TRUE" 
                      sub="This will happen" 
                      xp={rumour.xpReward} 
                      type="true" 
                      onClick={() => onVote("true")} 
                    />
                    <VoteButton 
                      label="FALSE" 
                      sub="This won't happen" 
                      xp={rumour.xpReward} 
                      type="false" 
                      onClick={() => onVote("false")} 
                    />
                    <VoteButton 
                      label="TOO EARLY TO CALL" 
                      sub="Ask me in a few weeks" 
                      xp={5} 
                      type="tooEarly" 
                      onClick={() => onVote("tooEarly")} 
                    />
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Your Vote</p>
                      <p className="text-sm font-black text-white flex items-center gap-2">
                        {userVote?.vote.toUpperCase()} 
                        {userVote?.vote === "true" ? <Check size={14} className="text-emerald-500" /> : 
                         userVote?.vote === "false" ? <X size={14} className="text-red-500" /> : 
                         <HelpCircle size={14} className="text-gray-500" />}
                      </p>
                    </div>
                    <p className="text-[9px] text-gray-600 font-bold uppercase">
                      {new Date(userVote?.votedAt).toLocaleDateString()}
                    </p>
                  </div>
                )}

                {/* Resolution Card */}
                {isResolved && (
                  <div className={cn(
                    "p-4 rounded-xl border flex flex-col gap-2",
                    rumour.status === "confirmed" ? "bg-emerald-950/40 border-emerald-500/50" :
                    rumour.status === "denied" ? "bg-red-950/40 border-red-500/50" :
                    "bg-white/5 border-white/10"
                  )}>
                    <div className="flex items-center justify-between">
                      <span className={cn(
                        "text-xs font-black uppercase tracking-widest",
                        rumour.status === "confirmed" ? "text-emerald-500" :
                        rumour.status === "denied" ? "text-red-500" :
                        "text-gray-500"
                      )}>
                        {rumour.status.toUpperCase()} {rumour.status === "confirmed" ? "✅" : rumour.status === "denied" ? "❌" : "⌛"}
                      </span>
                      <span className="text-[9px] text-gray-500 font-bold uppercase">{rumour.resolutionDate}</span>
                    </div>
                    <p className="text-sm text-white font-medium leading-relaxed">
                      {rumour.resolution}
                    </p>
                    
                    {userVote && userVote.scored && (
                      <div className="mt-2 pt-3 border-t border-white/10">
                        {userVote.xpEarned > 0 ? (
                          <div className="flex items-center gap-2 text-emerald-500">
                            <Award size={14} />
                            <span className="text-[10px] font-black uppercase tracking-widest">You got it right! +{userVote.xpEarned} XP</span>
                          </div>
                        ) : (
                          <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Not this time. The paddock had other plans.</span>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Related Rumours */}
              {rumour.relatedRumourIds.length > 0 && (
                <div className="space-y-3">
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-500">Connected Stories</h5>
                  <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    {rumour.relatedRumourIds.map(id => (
                      <div key={id} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 whitespace-nowrap">
                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{id.replace(/_/g, ' ')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const VoteButton = ({ label, sub, xp, type, onClick }: { label: string, sub: string, xp: number, type: string, onClick: () => void }) => (
  <motion.button
    whileTap={{ scale: 0.97 }}
    onClick={onClick}
    className={cn(
      "w-full p-4 rounded-xl border flex items-center justify-between text-left transition-all",
      type === "true" ? "border-emerald-500/30 hover:bg-emerald-500/10" :
      type === "false" ? "border-red-500/30 hover:bg-red-500/10" :
      "border-white/10 hover:bg-white/10"
    )}
  >
    <div className="flex flex-col">
      <div className="flex items-center gap-2">
        <span className={cn(
          "text-sm font-black uppercase tracking-widest",
          type === "true" ? "text-emerald-500" :
          type === "false" ? "text-red-500" :
          "text-white"
        )}>
          {type === "true" ? "✅" : type === "false" ? "❌" : "🤔"} {label}
        </span>
      </div>
      <span className="text-[10px] text-gray-500 font-bold uppercase mt-1">{sub}</span>
    </div>
    <div className="px-2 py-1 bg-amber-500/10 border border-amber-500/20 rounded-md">
      <span className="text-[9px] font-black text-amber-500">+{xp} XP</span>
    </div>
  </motion.button>
);
