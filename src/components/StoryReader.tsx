import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Star } from "lucide-react";
import { ArchiveBrief, ArchiveCardData } from "../types";
import { ArchiveCard } from "./ArchiveCard";
import { generateArchiveStory } from "../services/archiveService";
import { usePaddockStore } from "../hooks/usePaddockStore";
import { cn } from "../utils/cn";

interface StoryReaderProps {
  archive: ArchiveBrief;
  onClose: () => void;
}

export const StoryReader: React.FC<StoryReaderProps> = ({ archive, onClose }) => {
  const { stats, updateArchiveProgress, addBonusXP } = usePaddockStore();
  const [cards, setCards] = useState<ArchiveCardData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showCompletion, setShowCompletion] = useState(false);
  const [rating, setRating] = useState(0);
  const [isTragedy] = useState(archive.category === "tragedy");

  useEffect(() => {
    const loadStory = async () => {
      setLoading(true);
      
      let loadedCards: ArchiveCardData[] = [];
      
      // Special handling for Founding Season
      if (archive.id === "founding_season_2026") {
        const saved = localStorage.getItem('paddock_founding_season_cards');
        if (saved) {
          loadedCards = JSON.parse(saved);
        }
      } else {
        loadedCards = await generateArchiveStory(archive);
      }
      
      setCards(loadedCards);
      
      // Restore position
      const progress = stats.archiveProgress?.[archive.id];
      if (progress && progress.cardsRead > 0 && loadedCards.length > 0) {
        setCurrentIndex(Math.min(progress.cardsRead - 1, loadedCards.length - 1));
      }
      
      setLoading(false);
    };

    loadStory();
  }, [archive.id]);

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      updateArchiveProgress(archive.id, nextIndex + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleComplete = () => {
    if (!stats.archiveProgress?.[archive.id]?.completed) {
      if (!isTragedy) {
        addBonusXP(50);
      }
      updateArchiveProgress(archive.id, cards.length, true);
    }
    setShowCompletion(true);
  };

  const handleRate = (r: number) => {
    setRating(r);
    updateArchiveProgress(archive.id, cards.length, true, r);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 z-[500] bg-black flex flex-col items-center justify-center p-8">
        <div 
          className="absolute inset-0 opacity-20"
          style={{ background: `radial-gradient(circle at 50% 50%, ${archive.coverColour}40 0%, transparent 70%)` }}
        />
        <h2 className="text-2xl font-black text-white text-center mb-8 z-10">{archive.title}</h2>
        <div className="w-full max-w-xs h-1.5 bg-white/10 rounded-full overflow-hidden z-10">
          <motion.div 
            className="h-full bg-brand"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mt-4 z-10">Loading story...</p>
      </div>
    );
  }

  if (showCompletion) {
    return (
      <div className="fixed inset-0 z-[500] bg-black flex flex-col items-center justify-center p-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center"
        >
          <div className="text-[#C9A84C] text-xs font-black tracking-[6px] uppercase mb-4">Story Complete</div>
          <h2 className="text-3xl font-black text-white mb-8">{archive.title}</h2>
          
          {!isTragedy && (
            <>
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-amber-500 text-2xl font-black mb-12"
              >
                +50 XP
              </motion.div>

              <div className="mb-12">
                <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mb-4">How was this story?</p>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button 
                      key={star}
                      onClick={() => handleRate(star)}
                      className={cn(
                        "p-2 transition-all",
                        rating >= star ? "text-amber-500 scale-110" : "text-white/20"
                      )}
                    >
                      <Star size={32} fill={rating >= star ? "currentColor" : "none"} />
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <button 
            onClick={onClose}
            className="w-full max-w-xs bg-brand text-white py-4 rounded-full font-black uppercase tracking-widest text-sm active:scale-95 transition-all"
          >
            Back to Archive
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[500] bg-black overflow-hidden flex flex-col">
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 right-0 z-20 flex gap-[2px] p-2">
        {cards.map((_, i) => (
          <div 
            key={i} 
            className="h-[3px] flex-1 rounded-full overflow-hidden bg-[#2A2A2A]"
          >
            <div 
              className={cn(
                "h-full transition-all duration-300",
                i <= currentIndex ? "bg-brand" : "bg-transparent"
              )}
            />
          </div>
        ))}
      </div>

      {/* Header Controls */}
      <div className="absolute top-6 left-0 right-0 z-20 flex justify-between items-center px-6">
        <div className="text-white text-[12px] font-bold tracking-widest opacity-60">
          {currentIndex + 1} / {cards.length}
        </div>
        <button 
          onClick={onClose}
          className="size-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white active:scale-90 transition-all"
        >
          <X size={18} />
        </button>
      </div>

      {/* Card Content */}
      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          {cards.length > 0 ? (
            <motion.div
              key={currentIndex}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute inset-0"
            >
              <ArchiveCard card={cards[currentIndex]} isTragedy={isTragedy} />
            </motion.div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
              <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">No cards found for this story.</p>
            </div>
          )}
        </AnimatePresence>

        {/* Interaction Layers */}
        {cards.length > 0 && (
          <div className="absolute inset-0 z-10 flex">
            <div 
              className="w-[40%] h-full cursor-pointer" 
              onClick={handlePrev}
            />
            <div 
              className="w-[60%] h-full cursor-pointer" 
              onClick={handleNext}
            />
          </div>
        )}
      </div>
    </div>
  );
};
