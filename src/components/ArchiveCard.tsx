import React from "react";
import { motion } from "motion/react";
import { ArchiveCardData } from "../types";
import { cn } from "../utils/cn";

interface ArchiveCardProps {
  card: ArchiveCardData;
  isTragedy?: boolean;
}

export const ArchiveCard: React.FC<ArchiveCardProps> = ({ card, isTragedy }) => {
  const accentColor = isTragedy ? "#555555" : card.accentColour;
  const textColor = isTragedy ? "#AAAAAA" : "#FFFFFF";

  const renderContent = () => {
    switch (card.backgroundStyle) {
      case "stat_focused":
        return (
          <div className="flex flex-col h-full p-8">
            <div className="h-[35%] flex items-start">
              <h2 className="text-2xl font-black uppercase tracking-tight leading-tight" style={{ color: textColor }}>
                {card.headline}
              </h2>
            </div>
            <div className="h-[65%] flex flex-col justify-center items-center text-center">
              {card.statHighlight && (
                <>
                  <div className="text-7xl font-black tracking-tighter mb-1" style={{ color: textColor }}>
                    {card.statHighlight.primary}
                  </div>
                  <div className="text-base font-bold text-gray-500 uppercase tracking-widest mb-6">
                    {card.statHighlight.primaryLabel}
                  </div>
                  <div className="w-full h-px bg-white/20 mb-6" />
                  <div className="text-4xl font-black tracking-tight mb-1" style={{ color: accentColor }}>
                    {card.statHighlight.secondary}
                  </div>
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                    {card.statHighlight.secondaryLabel}
                  </div>
                </>
              )}
            </div>
          </div>
        );

      case "quote_focused":
        return (
          <div className="flex flex-col h-full p-8 justify-center items-center relative overflow-hidden">
            <div 
              className="absolute top-[-20px] left-[20px] text-[140px] font-serif select-none pointer-events-none"
              style={{ color: accentColor, opacity: 0.15 }}
            >
              "
            </div>
            {card.quote && (
              <div className="z-10 flex flex-col items-center max-w-[85%]">
                <p className="text-xl italic font-medium text-center leading-relaxed mb-8" style={{ color: textColor }}>
                  {card.quote.text}
                </p>
                <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">
                  — {card.quote.attribution}, {card.quote.year}
                </div>
              </div>
            )}
          </div>
        );

      case "split":
        return (
          <div className="flex h-full">
            <div className="flex-1 flex flex-col justify-center items-center p-6 border-r border-white/15">
              {card.statHighlight && (
                <>
                  <div className="text-5xl font-black mb-2" style={{ color: accentColor }}>
                    {card.statHighlight.primary}
                  </div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">
                    {card.statHighlight.primaryLabel}
                  </div>
                </>
              )}
            </div>
            <div className="flex-1 flex flex-col justify-center items-center p-6">
              {card.statHighlight && (
                <>
                  <div className="text-5xl font-black mb-2 text-white">
                    {card.statHighlight.secondary}
                  </div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">
                    {card.statHighlight.secondaryLabel}
                  </div>
                </>
              )}
            </div>
          </div>
        );

      case "gradient":
      default:
        return (
          <div className="flex flex-col h-full p-8">
            <div className="h-1/3 flex items-start">
              <h2 className="text-3xl font-black uppercase tracking-tight leading-tight" style={{ color: textColor }}>
                {card.headline}
              </h2>
            </div>
            <div className="h-2/3 flex items-end pb-12">
              <p className="text-lg leading-relaxed font-medium" style={{ color: textColor }}>
                {card.body}
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div 
      className={cn(
        "w-full h-full relative overflow-hidden",
        isTragedy ? "bg-[#0A0A0A]" : "bg-black"
      )}
    >
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{ 
          background: `radial-gradient(circle at 50% 50%, ${accentColor}40 0%, transparent 70%)` 
        }}
      />
      
      {renderContent()}
    </div>
  );
};
