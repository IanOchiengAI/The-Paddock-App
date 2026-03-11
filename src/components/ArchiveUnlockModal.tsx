import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock } from "lucide-react";
import { ArchiveBrief } from "../types";

interface ArchiveUnlockModalProps {
  archive: ArchiveBrief | null;
  onClose: () => void;
  onReadNow: () => void;
}

export const ArchiveUnlockModal: React.FC<ArchiveUnlockModalProps> = ({ archive, onClose, onReadNow }) => {
  if (!archive) return null;

  return (
    <div className="fixed inset-0 z-[600] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-full max-w-sm bg-card-bg border border-white/10 rounded-[32px] p-8 flex flex-col items-center text-center shadow-2xl"
      >
        <div className="relative mb-8">
          {/* Locked Card Preview */}
          <div 
            className="w-40 h-60 rounded-2xl bg-[#111111] border border-white/5 flex flex-col items-center justify-center relative overflow-hidden grayscale"
          >
            <div 
              className="absolute inset-0 opacity-20"
              style={{ background: `linear-gradient(to bottom, ${archive.coverColour}, transparent)` }}
            />
            <Lock size={40} className="text-[#444444] mb-4 z-10" />
            
            {/* Shimmer Sweep */}
            <motion.div 
              className="absolute inset-0 z-20"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeInOut" }}
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)"
              }}
            />
            
            {/* Unlock Transition */}
            <motion.div 
              className="absolute inset-0 z-30 bg-transparent"
              initial={{ backdropFilter: "grayscale(100%)" }}
              animate={{ backdropFilter: "grayscale(0%)" }}
              transition={{ duration: 0.4, delay: 1.3 }}
            />
          </div>

          {/* Floating XP */}
          <motion.div 
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: -40, opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.6 }}
            className="absolute -top-4 right-0 text-amber-500 font-black text-xl"
          >
            +50 XP
          </motion.div>
        </div>

        <div className="text-[#C9A84C] text-[10px] font-black tracking-[4px] uppercase mb-2">New Story Unlocked</div>
        <h2 className="text-2xl font-black text-white mb-8">{archive.title}</h2>

        <div className="flex flex-col gap-3 w-full">
          <button 
            onClick={onReadNow}
            className="w-full bg-brand text-white py-4 rounded-full font-black uppercase tracking-widest text-sm active:scale-95 transition-all"
          >
            Read Now
          </button>
          <button 
            onClick={onClose}
            className="w-full py-4 text-gray-500 font-black uppercase text-[10px] tracking-widest active:scale-95 transition-all"
          >
            Later
          </button>
        </div>
      </motion.div>
    </div>
  );
};
