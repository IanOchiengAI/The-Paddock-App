import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Swords, AlertCircle, Check } from "lucide-react";
import { H2HChallenge } from "../types";
import { cn } from "../utils/cn";

interface H2HChallengeJoinerProps {
  onClose: () => void;
  onJoin: (code: string) => void;
  pendingChallenge?: H2HChallenge | null;
  onAccept?: (challenge: H2HChallenge) => void;
}

export const H2HChallengeJoiner: React.FC<H2HChallengeJoinerProps> = ({ 
  onClose, 
  onJoin,
  pendingChallenge,
  onAccept
}) => {
  const [code, setCode] = useState(["", "", "", "", "", "", "", ""]);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    const newCode = [...code];
    newCode[index] = value.toUpperCase().slice(-1);
    setCode(newCode);

    if (value && index < 7) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData("text").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
    if (pasted.length === 8) {
      setCode(pasted.split(""));
    }
  };

  const handleSubmit = () => {
    onJoin(code.join(""));
  };

  const isComplete = code.every(char => char !== "");

  return (
    <div className="fixed inset-0 z-[600] flex items-end justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        className="w-full max-w-md bg-[#0A0A0A] rounded-t-[32px] p-8 pb-12 relative border-t border-white/10"
        style={{ height: pendingChallenge ? "auto" : "60vh" }}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 size-10 rounded-full bg-white/5 flex items-center justify-center text-white"
        >
          <X size={20} />
        </button>

        <AnimatePresence mode="wait">
          {!pendingChallenge ? (
            <motion.div 
              key="entry"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <div className="size-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 mb-6">
                <Swords size={32} />
              </div>
              <h2 className="text-2xl font-black text-white mb-2">Enter Challenge Code</h2>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-12 text-center">
                Ask your rival for their 8-character code
              </p>

              <div className="flex gap-2 mb-12" onPaste={handlePaste}>
                {code.map((char, i) => (
                  <input
                    key={i}
                    ref={el => inputs.current[i] = el}
                    type="text"
                    value={char}
                    onChange={e => handleChange(i, e.target.value)}
                    onKeyDown={e => handleKeyDown(i, e)}
                    className="size-10 sm:size-12 bg-white/5 border-2 border-white/10 rounded-xl text-center text-xl font-mono font-black text-white focus:border-brand focus:outline-none transition-all"
                  />
                ))}
              </div>

              <button 
                disabled={!isComplete}
                onClick={handleSubmit}
                className={cn(
                  "w-full py-4 rounded-full font-black uppercase tracking-widest text-sm transition-all",
                  isComplete ? "bg-brand text-white" : "bg-white/5 text-gray-600 cursor-not-allowed"
                )}
              >
                Join Battle
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="confirmation"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center"
            >
              <div className="size-20 rounded-full border-4 border-brand/20 p-1 mb-6">
                <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-white font-black text-3xl">
                  {pendingChallenge.challenger.displayName?.charAt(0)}
                </div>
              </div>
              
              <div className="text-brand text-[10px] font-black tracking-[4px] uppercase mb-2">Challenge Received</div>
              <h2 className="text-2xl font-black text-white mb-1">
                {pendingChallenge.challenger.displayName}
              </h2>
              <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-8">
                {pendingChallenge.challenger.tier} • {pendingChallenge.challenger.team}
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-12 w-full text-center">
                <div className="text-gray-400 text-sm italic mb-4">
                  "{pendingChallenge.taunt || "Think you know F1? Prove it."}"
                </div>
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-[2px]">
                  Battle for {pendingChallenge.raceName}
                </div>
              </div>

              <div className="w-full space-y-3">
                <button 
                  onClick={() => onAccept?.(pendingChallenge)}
                  className="w-full bg-brand text-white py-4 rounded-full font-black uppercase tracking-widest text-sm"
                >
                  Accept Battle
                </button>
                <button 
                  onClick={onClose}
                  className="w-full text-gray-500 py-2 font-black uppercase tracking-widest text-[10px]"
                >
                  Decline
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
