import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap } from "lucide-react";
import { cn } from "../utils/cn";
import { ErgastDriverStanding, DOTDVote } from "../types";

interface DOTDVotingCardProps {
  driver: ErgastDriverStanding;
  isSelected: boolean;
  onSelect: () => void;
  percentage?: number;
  topReason?: string;
  showStats?: boolean;
  contextText?: string;
}

const DOTDVotingCard: React.FC<DOTDVotingCardProps> = ({ 
  driver, 
  isSelected, 
  onSelect, 
  percentage, 
  topReason,
  showStats = false,
  contextText
}) => (
  <motion.button
    whileTap={{ scale: 0.98 }}
    onClick={onSelect}
    className={cn(
      "w-full p-4 rounded-2xl border-2 transition-all text-left relative overflow-hidden",
      isSelected ? "bg-brand/10 border-brand shadow-[0_0_15px_rgba(232,0,45,0.2)]" : "bg-white/5 border-transparent hover:border-white/10"
    )}
  >
    <div className="flex items-center justify-between relative z-10">
      <div className="flex items-center gap-3">
        <div className="w-1 h-8 rounded-full" style={{ backgroundColor: driver.Constructors?.[0]?.constructorId === 'ferrari' ? '#E8002D' : '#3671C6' }}></div>
        <div className="flex flex-col">
          <span className="text-sm font-black italic uppercase">{driver.Driver.givenName} {driver.Driver.familyName}</span>
          <span className="text-[10px] text-gray-500 font-bold uppercase">{driver.Constructors?.[0]?.name || "Unknown"}</span>
          {contextText && <span className="text-[9px] text-brand font-bold mt-1 uppercase">{contextText}</span>}
        </div>
      </div>
      {showStats && percentage !== undefined && (
        <div className="text-right">
          <span className="text-xl font-black italic">{percentage}%</span>
        </div>
      )}
    </div>
    
    {showStats && percentage !== undefined && (
      <div className="mt-3">
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            className="h-full bg-brand"
          />
        </div>
        {topReason && (
          <div className="mt-2 flex items-center gap-1">
            <Zap size={8} className="text-yellow-500" />
            <span className="text-[8px] font-bold text-gray-500 uppercase">Top Reason: {topReason}</span>
          </div>
        )}
      </div>
    )}
  </motion.button>
);

export const DOTDVoting = ({ 
  drivers, 
  onVote, 
  initialVote, 
  title, 
  subtitle, 
  showStats = false,
  livePercentages = {},
  topReasons = {},
  isLocked = false,
  filterMidfield = false
}: {
  drivers: ErgastDriverStanding[],
  onVote: (driverId: string, reasons?: string[]) => void,
  initialVote?: DOTDVote | string | null,
  title: string,
  subtitle: string,
  showStats?: boolean,
  livePercentages?: Record<string, number>,
  topReasons?: Record<string, string>,
  isLocked?: boolean,
  filterMidfield?: boolean
}) => {
  const [selectedDriver, setSelectedDriver] = useState<string | null>(() => {
    if (typeof initialVote === 'string') return initialVote;
    if (initialVote && typeof initialVote === 'object') return initialVote.driverId;
    return null;
  });
  const [selectedReasons, setSelectedReasons] = useState<string[]>(() => {
    if (initialVote && typeof initialVote === 'object') return initialVote.reasons;
    return [];
  });
  const [showReasonPicker, setShowReasonPicker] = useState(false);

  const reasons = ["Overtakes", "Recovery drive", "Tire management", "Under pressure", "Defending", "Pace"];

  const handleDriverSelect = (driverId: string) => {
    if (isLocked) return;
    setSelectedDriver(driverId);
    if (showStats) {
      setShowReasonPicker(true);
    } else {
      onVote(driverId);
    }
  };

  const handleReasonToggle = (reason: string) => {
    setSelectedReasons(prev => 
      prev.includes(reason) ? prev.filter(r => r !== reason) : [...prev, reason].slice(0, 3)
    );
  };

  const submitVote = () => {
    if (selectedDriver) {
      onVote(selectedDriver, selectedReasons);
      setShowReasonPicker(false);
    }
  };

  const filteredDrivers = filterMidfield 
    ? drivers.filter(d => parseInt(d.position) > 5) 
    : drivers;

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-2xl font-black italic uppercase">{title}</h2>
        <p className="text-gray-500 text-xs mt-1 uppercase tracking-widest">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {filteredDrivers.map(d => {
          const driverId = d.Driver.driverId;
          const isSelected = selectedDriver === driverId;
          
          let contextText = "";
          if (filterMidfield) {
             const grid = parseInt(d.position) + Math.floor(Math.random() * 5);
             contextText = `Started P${grid} → Finished P${d.position}`;
          }

          return (
            <DOTDVotingCard 
              key={driverId}
              driver={d}
              isSelected={isSelected}
              onSelect={() => handleDriverSelect(driverId)}
              showStats={showStats}
              percentage={livePercentages[driverId] || 0}
              topReason={topReasons[driverId]}
              contextText={contextText}
            />
          );
        })}
      </div>

      <AnimatePresence>
        {showReasonPicker && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-0 z-50 flex items-end justify-center p-5 bg-black/60 backdrop-blur-sm"
          >
            <div className="w-full max-w-md bg-card-bg border border-white/10 rounded-t-3xl p-8 pb-12 shadow-2xl">
              <div className="w-12 h-1.5 bg-white/10 rounded-full mx-auto mb-6" />
              <h3 className="text-xl font-black italic uppercase mb-2">Why this driver?</h3>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-6">Select up to 3 reasons</p>
              
              <div className="grid grid-cols-2 gap-3 mb-8">
                {reasons.map(r => (
                  <button
                    key={r}
                    onClick={() => handleReasonToggle(r)}
                    className={cn(
                      "py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2",
                      selectedReasons.includes(r) ? "bg-brand border-brand text-white" : "bg-white/5 border-transparent text-gray-500"
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <button 
                onClick={submitVote}
                disabled={selectedReasons.length === 0}
                className={cn(
                  "w-full py-4 rounded-full font-black uppercase text-xs tracking-widest transition-all",
                  selectedReasons.length > 0 ? "bg-brand text-white shadow-lg shadow-brand/20" : "bg-white/5 text-gray-500"
                )}
              >
                Submit Vote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
