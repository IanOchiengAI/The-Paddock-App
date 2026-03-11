import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BingoCard as BingoCardType, BingoEvent } from "../types";
import { checkBingoLines, getEventXP } from "../utils/bingoUtils";
import { cn } from "../utils/cn";
import { Trophy, Zap, Share2, CheckCircle2 } from "lucide-react";

interface BingoCardProps {
  card: BingoCardType;
  onMarkCell: (row: number, col: number, xp: number, isLine: boolean, isFullHouse: boolean, lineId?: string) => void;
  isLive: boolean;
  teamColor?: string;
  raceName: string;
}

export const BingoCard: React.FC<BingoCardProps> = ({ 
  card, 
  onMarkCell, 
  isLive, 
  teamColor = "#E8002D",
  raceName
}) => {
  const [showLineBanner, setShowLineBanner] = useState(false);
  const [showFullHouse, setShowFullHouse] = useState(false);
  const [lastMarked, setLastMarked] = useState<{ r: number, c: number } | null>(null);

  const handleCellClick = (r: number, c: number) => {
    if (!isLive) {
      // Show toast or alert (handled by parent usually, but let's keep it simple)
      return;
    }

    if (card.marked[r][c]) return;

    const event = card.card[r][c];
    if (!event) return;
    const xp = getEventXP(event.probability);
    
    // Optimistically check for new lines
    const newMarked = [...card.marked.map(row => [...row])];
    newMarked[r][c] = true;
    
    const currentLines = card.linesCompleted;
    const allLines = checkBingoLines(newMarked);
    const newLines = allLines.filter(l => !currentLines.includes(l));
    
    const isLine = newLines.length > 0;
    const isFullHouse = newMarked.every(row => row.every(cell => cell));

    setLastMarked({ r, c });
    onMarkCell(r, c, xp, isLine, isFullHouse, newLines[0]);

    if (isLine) {
      setShowLineBanner(true);
      setTimeout(() => setShowLineBanner(false), 2000);
    }
    
    if (isFullHouse) {
      setShowFullHouse(true);
    }
  };

  const handleShare = async () => {
    const markedCount = card.marked.flat().filter(Boolean).length;
    const lineCount = card.linesCompleted.length;
    const text = `My Race Bingo card for ${raceName} 🏁\n${markedCount}/9 events marked ✅\n${lineCount > 0 ? `Got ${lineCount} LINE${lineCount > 1 ? 'S' : ''}! ⚡` : ''}\nThe Paddock App`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "The Paddock Bingo",
          text: text,
          url: window.location.href
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      navigator.clipboard.writeText(text);
      alert("Copied to clipboard!");
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-md mx-auto">
      <AnimatePresence>
        {showLineBanner && (
          <motion.div 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="fixed top-0 left-0 right-0 h-12 bg-brand z-[500] flex items-center justify-center gap-2 shadow-lg"
          >
            <Zap size={18} className="text-white fill-white" />
            <span className="text-white font-black uppercase tracking-widest text-sm">Line Complete! +25 XP</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div 
        className={cn(
          "relative w-full aspect-[1/1.05] rounded-2xl bg-[#1A1A1A] p-1 overflow-hidden transition-shadow duration-500",
          card.linesCompleted.length > 0 && "shadow-[0_0_20px_rgba(232,0,45,0.3)]"
        )}
      >
        <div className="grid grid-cols-3 grid-rows-3 gap-px bg-[#2A2A2A] h-full rounded-xl overflow-hidden">
          {card.card.flatMap((row, r) => (
            row.map((event, c) => {
              if (!event) return null;
              const isMarked = card.marked[r][c];
              const isLastMarked = lastMarked?.r === r && lastMarked?.c === c;

              return (
                <motion.button
                  key={`cell-${r}-${c}`}
                  onClick={() => handleCellClick(r, c)}
                  whileTap={isLive && !isMarked ? { scale: 0.95 } : {}}
                  animate={isLastMarked ? {
                    scale: [1, 1.1, 1],
                    rotate: [0, -2, 2, 0]
                  } : {}}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    "relative flex flex-col items-center justify-center p-2 transition-all duration-300",
                    isMarked ? "bg-opacity-80" : "bg-[#111111] hover:bg-[#151515]"
                  )}
                  style={{ 
                    backgroundColor: isMarked ? `${teamColor}CC` : undefined 
                  }}
                >
                  <span className={cn(
                    "text-2xl mb-1 transition-opacity",
                    isMarked ? "opacity-20" : "opacity-100"
                  )}>
                    {event.emoji}
                  </span>
                  
                  <span className={cn(
                    "text-[10px] font-bold text-center leading-tight uppercase tracking-tight line-clamp-2",
                    isMarked ? "text-white/40" : "text-white"
                  )}>
                    {event.label}
                  </span>

                  {isMarked && (
                    <motion.div 
                      key={`check-${r}-${c}`}
                      initial={{ scale: 2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                      <span className="text-4xl">✅</span>
                    </motion.div>
                  )}

                  {/* Probability Indicator */}
                  {!isMarked && (
                    <div className="absolute bottom-1 right-1 flex items-center gap-1">
                      <div className={cn(
                        "size-1.5 rounded-full",
                        event.probability === "high" && "bg-[#00C851]",
                        event.probability === "medium" && "bg-[#F5A623]",
                        event.probability === "low" && "bg-[#FF4444]",
                        event.probability === "very_low" && "bg-[#8B00FF] animate-pulse-legendary"
                      )} />
                    </div>
                  )}
                </motion.button>
              );
            })
          ))}
        </div>
      </div>

      <button 
        onClick={handleShare}
        className="flex items-center justify-center gap-2 w-full py-4 bg-white/5 border border-white/10 rounded-full text-xs font-black uppercase tracking-widest text-gray-400 hover:bg-white/10 transition-colors"
      >
        <Share2 size={16} />
        Share Your Card
      </button>

      <AnimatePresence>
        {showFullHouse && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[600] bg-black/95 flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Trophy size={80} className="text-[#C9A84C] mb-4" />
            </motion.div>
            
            <h2 className="text-5xl font-black italic uppercase text-[#C9A84C] mb-2">Full House</h2>
            <p className="text-2xl font-black text-white mb-6">+100 XP</p>
            <p className="text-gray-400 italic mb-8">You watched everything!</p>
            
            <button 
              onClick={() => setShowFullHouse(false)}
              className="px-12 py-4 bg-[#C9A84C] text-black font-black uppercase rounded-full tracking-widest"
            >
              Dismiss
            </button>

            {/* Simulated Gold Confetti */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ 
                    top: -20, 
                    left: `${Math.random() * 100}%`,
                    rotate: 0 
                  }}
                  animate={{ 
                    top: "110%",
                    rotate: 360,
                    left: `${(Math.random() * 100)}%`
                  }}
                  transition={{ 
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                  className="absolute w-2 h-2 bg-[#C9A84C]"
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse-legendary {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.2); }
        }
        .animate-pulse-legendary {
          animation: pulse-legendary 1.5s infinite;
        }
      `}} />
    </div>
  );
};
