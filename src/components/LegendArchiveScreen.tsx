import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, Trophy, ChevronRight, Star } from "lucide-react";
import { LEGENDS_ARCHIVES, FOUNDING_SEASON_ARCHIVE } from "../data/legendsArchive";
import { usePaddockStore } from "../hooks/usePaddockStore";
import { ArchiveBrief } from "../types";
import { StoryReader } from "./StoryReader";
import { cn } from "../utils/cn";

const THRESHOLDS = [0, 40, 55, 65, 75, 85];

export const LegendArchiveScreen: React.FC = () => {
  const { stats } = usePaddockStore();
  const [selectedArchive, setSelectedArchive] = useState<ArchiveBrief | null>(null);
  
  const accuracy = stats.accuracyPct || 0;
  const progress = stats.archiveProgress || {};

  const isUnlocked = (archive: ArchiveBrief) => {
    if (archive.unlockRequirement.type === "free") return true;
    if (archive.unlockRequirement.type === "founding_season") return true;
    return accuracy >= archive.unlockRequirement.threshold;
  };

  const nextUnlock = LEGENDS_ARCHIVES.find(a => !isUnlocked(a));

  return (
    <div className="flex flex-col gap-8 pb-32">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-black tracking-tight italic uppercase">
          Legends <span className="text-brand">Archive</span> 🏆
        </h1>
        <p className="text-gray-500 text-sm font-medium">
          Unlock stories by improving your prediction accuracy
        </p>
      </header>

      {/* Accuracy Tracker */}
      <div className="bg-card-bg border border-white/10 rounded-3xl p-6">
        <div className="flex justify-between items-end mb-6">
          <div>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Current Accuracy</p>
            <p className="text-3xl font-black italic">{accuracy}%</p>
          </div>
          {nextUnlock && (
            <div className="text-right">
              <p className="text-[10px] font-black text-brand uppercase tracking-widest mb-1">Next Unlock</p>
              <p className="text-xs font-bold text-white">{nextUnlock.title}</p>
            </div>
          )}
        </div>

        <div className="relative h-8 flex items-center mb-4">
          {/* Track */}
          <div className="absolute inset-x-0 h-1.5 bg-white/5 rounded-full" />
          {/* Fill */}
          <motion.div 
            className="absolute left-0 h-1.5 bg-brand rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${accuracy}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
          {/* Threshold Markers */}
          {THRESHOLDS.map((t) => (
            <div 
              key={t}
              className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center"
              style={{ left: `${t}%` }}
            >
              <div className={cn(
                "size-2.5 rounded-full border-2 transition-all",
                accuracy >= t ? "bg-brand border-brand" : "bg-black border-white/30"
              )} />
              <span className="text-[8px] font-bold text-gray-500 mt-4">{t}%</span>
            </div>
          ))}
          {/* Pointer */}
          <motion.div 
            className="absolute -top-1 -translate-x-1/2 text-brand"
            initial={{ left: 0 }}
            animate={{ left: `${accuracy}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-brand" />
          </motion.div>
        </div>

        {nextUnlock && accuracy < nextUnlock.unlockRequirement.threshold && (
          <p className="text-[10px] font-bold text-gray-500 text-center uppercase tracking-widest mt-6">
            You need <span className="text-white">{(nextUnlock.unlockRequirement.threshold - accuracy).toFixed(1)}%</span> more accuracy to unlock
          </p>
        )}
      </div>

      {/* Founding Season Card */}
      <ArchiveCardItem 
        archive={FOUNDING_SEASON_ARCHIVE} 
        isUnlocked={true} 
        progress={progress[FOUNDING_SEASON_ARCHIVE.id]}
        onClick={() => setSelectedArchive(FOUNDING_SEASON_ARCHIVE)}
        isFullWidth
      />

      {/* Grid */}
      <div className="grid grid-cols-2 gap-4">
        {LEGENDS_ARCHIVES.map((archive) => (
          <ArchiveCardItem 
            key={archive.id}
            archive={archive}
            isUnlocked={isUnlocked(archive)}
            progress={progress[archive.id]}
            onClick={() => isUnlocked(archive) && setSelectedArchive(archive)}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedArchive && (
          <StoryReader 
            archive={selectedArchive} 
            onClose={() => setSelectedArchive(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const ArchiveCardItem: React.FC<{ 
  archive: ArchiveBrief, 
  isUnlocked: boolean, 
  progress?: any, 
  onClick: () => void,
  isFullWidth?: boolean
}> = ({ 
  archive, 
  isUnlocked, 
  progress, 
  onClick,
  isFullWidth 
}) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300",
        isFullWidth ? "aspect-[21/9]" : "aspect-[2/3]",
        isUnlocked ? "bg-card-bg border border-white/10 shadow-2xl" : "bg-[#111111] grayscale border border-white/5",
        archive.id === "founding_season_2026" && "border-[#C9A84C]/30 shadow-[0_0_20px_rgba(201,168,76,0.15)]"
      )}
    >
      {/* Background Gradient */}
      {isUnlocked && (
        <div 
          className="absolute inset-0 opacity-30"
          style={{ background: `linear-gradient(to bottom, ${archive.coverColour}50, transparent)` }}
        />
      )}

      <div className="absolute inset-0 p-4 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: isUnlocked ? archive.coverColour : "#444444" }}>
            {archive.era} • {archive.category}
          </span>
          {archive.isLive && (
            <div className="flex items-center gap-1.5 bg-red-500/20 border border-red-500/30 px-2 py-0.5 rounded text-[8px] font-black text-red-500 uppercase tracking-widest">
              <span className="size-1.5 rounded-full bg-red-500 animate-pulse" />
              Live
            </div>
          )}
        </div>

        <h3 className={cn(
          "text-lg font-black italic uppercase leading-tight mb-1",
          isUnlocked ? "text-white" : "text-[#444444]"
        )}>
          {archive.title}
        </h3>
        
        {isUnlocked ? (
          <p className="text-[11px] text-gray-500 font-medium line-clamp-2 mb-auto">
            {archive.subtitle}
          </p>
        ) : (
          <p className="text-[11px] text-[#555555] font-medium italic line-clamp-3 mb-auto">
            {archive.previewTeaser}
          </p>
        )}

        {!isUnlocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px]">
            <Lock size={32} className="text-[#444444] mb-4" />
            <div className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-2">
              <span className="text-xs">🎯</span>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{archive.unlockRequirement.threshold}% Accuracy</span>
            </div>
          </div>
        )}

        {isUnlocked && (
          <div className="mt-auto flex items-end justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                {archive.totalCards || "?"} Chapters
              </span>
              {progress?.completed && (
                <div className="flex items-center gap-1 text-emerald-500 text-[9px] font-black uppercase tracking-widest">
                  Completed
                </div>
              )}
            </div>
            <div className="size-8 rounded-full bg-white/5 flex items-center justify-center text-white/40">
              <ChevronRight size={16} />
            </div>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      {isUnlocked && progress?.cardsRead > 0 && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
          <div 
            className="h-full bg-brand"
            style={{ width: `${(progress.cardsRead / (archive.totalCards || 1)) * 100}%` }}
          />
        </div>
      )}
    </motion.div>
  );
};
