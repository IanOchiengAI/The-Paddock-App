import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, Flag, Info, Gamepad2, CloudRain } from "lucide-react";
import { cn } from "../utils/cn";
import { ErgastDriverStanding, UserPrediction, DOTDVote, TeamPerformance, BingoCard as BingoCardType } from "../types";
import { usePaddockStore } from "../hooks/usePaddockStore";
import { DOTDVoting } from "./DOTDVoting";
import { TeamPerformanceCard } from "./TeamPerformanceCard";
import { BingoCard } from "./BingoCard";
import { generateBingoCard } from "../utils/bingoUtils";

// Re-defining Skeleton here or importing it if it was in a shared file.
// Since it's small, I'll just redefine it or use a shared one if I had one.
const Skeleton = ({ className }: { className?: string }) => (
  <div className="animate-pulse bg-white/5 rounded-lg" style={{ height: '100%', width: '100%' }}>
    <div className={cn("w-full h-full", className)} />
  </div>
);

const LastUpdated = ({ timestamp }: { timestamp: number | null }) => {
  if (!timestamp) return null;
  const mins = Math.floor((Date.now() - timestamp) / 60000);
  return (
    <div className="text-[8px] text-gray-600 uppercase font-bold tracking-widest mt-1 text-center">
      Last Updated: {mins === 0 ? "Just now" : `${mins}m ago`}
    </div>
  );
};

export const RaceScreen = ({ 
  onNavigate,
  standings, 
  loading: parentLoading,
  onOpenWeatherRoom
}: { 
  onNavigate: (tab: string) => void,
  standings: { data: ErgastDriverStanding[], lastUpdated: number } | null,
  loading: boolean,
  onOpenWeatherRoom: () => void
}) => {
  const { stats, saveLiveDOTDVote, saveUnsungHeroVote, teamPerformance, saveBingoCard, markBingoCell } = usePaddockStore();
  const [activeSubTab, setActiveSubTab] = useState("timing");
  const [livePercentages, setLivePercentages] = useState<Record<string, number>>({});
  const [topReasons, setTopReasons] = useState<Record<string, string>>({});
  const [showUnsungHero, setShowUnsungHero] = useState(false);
  const [localLoading, setLocalLoading] = useState(true);
  const [telemetryData, setTelemetryData] = useState<{ lap: number, totalLaps: number } | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<TeamPerformance | null>(null);
  const [bingoToast, setBingoToast] = useState<string | null>(null);

  const currentRaceId = "2026-monaco";
  const raceRound = 6; // Mock round for Monaco
  const userId = "user-123"; // Mock user ID

  const bingoCard = stats.bingoHistory?.[currentRaceId];

  useEffect(() => {
    if (!bingoCard && !localLoading) {
      const newCard = generateBingoCard(userId, raceRound);
      saveBingoCard(currentRaceId, newCard);
    }
  }, [bingoCard, localLoading, currentRaceId, raceRound, userId]);

  const isRaceLive = true; // Mocking race as live for demo purposes
  const raceStartTime = new Date("2026-05-24T13:00:00Z"); // Mock Monaco start
  const liveVote = stats.dotdVotes?.[currentRaceId]?.liveVote;
  const unsungHeroVote = stats.dotdVotes?.[currentRaceId]?.unsungHeroVote;

  // Simulate lazy loading of race-specific data
  useEffect(() => {
    const timer = setTimeout(() => {
      setTelemetryData({ lap: 42, totalLaps: 78 });
      setLocalLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (activeSubTab === "dotd" && !localLoading) {
      const interval = setInterval(() => {
        const newPercentages: Record<string, number> = {};
        let total = 0;
        standings?.data.forEach(d => {
          const val = Math.floor(Math.random() * 20);
          newPercentages[d.Driver.driverId] = val;
          total += val;
        });
        // Normalize
        Object.keys(newPercentages).forEach(k => {
          newPercentages[k] = Math.round((newPercentages[k] / total) * 100);
        });
        setLivePercentages(newPercentages);
        
        const reasons = ["Overtakes", "Recovery drive", "Tire management", "Under pressure", "Defending", "Pace"];
        const newReasons: Record<string, string> = {};
        standings?.data.forEach(d => {
          newReasons[d.Driver.driverId] = reasons[Math.floor(Math.random() * reasons.length)];
        });
        setTopReasons(newReasons);
      }, 60000);
      return () => clearInterval(interval);
    }
  }, [activeSubTab, standings, localLoading]);

  if (parentLoading || localLoading) {
    return (
      <div className="space-y-6 flex flex-col">
        <div className="flex justify-between items-end mb-4">
          <div key="skeleton-1" className="h-8 w-32 bg-white/5 animate-pulse rounded-lg" />
          <div key="skeleton-2" className="h-4 w-24 bg-white/5 animate-pulse rounded-lg" />
        </div>
        <div key="skeleton-3" className="h-48 w-full bg-white/5 animate-pulse rounded-2xl" />
        <div className="flex gap-6 border-b border-white/10 pb-3">
          <div key="skeleton-4" className="h-4 w-16 bg-white/5 animate-pulse rounded-lg" />
          <div key="skeleton-5" className="h-4 w-20 bg-white/5 animate-pulse rounded-lg" />
        </div>
        <div className="space-y-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="size-10 rounded-full bg-white/5 animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-24 bg-white/5 animate-pulse rounded-lg" />
                <div className="h-3 w-16 bg-white/5 animate-pulse rounded-lg" />
              </div>
              <div className="h-4 w-12 bg-white/5 animate-pulse rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-6 h-full"
    >
      <div className="flex justify-between items-end">
        <h2 className="text-2xl font-black italic uppercase">War Room</h2>
        <span className="text-brand font-black text-[10px] uppercase tracking-widest animate-pulse">Live Telemetry</span>
      </div>

      {/* Constructor Form Section */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-500">Constructor Form</h3>
            <div className="group relative cursor-help">
              <Info size={10} className="text-gray-600" />
              <div className="absolute bottom-full left-0 mb-2 w-48 p-3 bg-black border border-white/10 rounded-xl text-[9px] text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none">
                Comparing 2026 actuals against 2025 race-for-race benchmarks.
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-5 px-5">
          {Object.values(teamPerformance).map(team => (
            <div key={team.id} onClick={() => setSelectedTeam(team)} className="cursor-pointer active:scale-95 transition-transform">
              <TeamPerformanceCard team={team} condensed={true} />
            </div>
          ))}
        </div>
      </section>

      <div className="relative h-48 rounded-2xl overflow-hidden border border-white/10">
        <img 
          src="https://picsum.photos/seed/monaco/800/400" 
          alt="Track Map" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg to-transparent"></div>
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <p className="text-[10px] font-bold text-brand uppercase tracking-widest mb-1">Circuit de Monaco</p>
          <h3 className="text-xl font-black italic uppercase">Lap {telemetryData?.lap} / {telemetryData?.totalLaps}</h3>
          <div key="marker-1" className="absolute top-1/2 left-[15%] -translate-y-1/2 size-2 bg-brand rounded-full ring-4 ring-brand/20 shadow-[0_0_10px_rgba(232,0,45,0.8)]"></div>
          <div key="marker-2" className="absolute top-[22%] left-[40%] size-2 bg-blue-500 rounded-full ring-4 ring-blue-500/20"></div>
          <div key="marker-3" className="absolute top-[22%] left-[45%] size-2 bg-orange-500 rounded-full ring-4 ring-orange-500/20"></div>
          <div key="marker-4" className="absolute top-[78%] left-[70%] size-2 bg-emerald-500 rounded-full ring-4 ring-emerald-500/20"></div>
        </div>
      </div>

      <div className="flex border-b border-white/10 gap-6 shrink-0">
        <button 
          onClick={() => setActiveSubTab("timing")}
          className={cn("pb-3 pt-2 text-xs font-black tracking-widest transition-all", activeSubTab === "timing" ? "border-b-2 border-brand text-white" : "text-gray-500")}
        >
          TIMING
        </button>
        <button 
          onClick={() => setActiveSubTab("dotd")}
          className={cn("pb-3 pt-2 text-xs font-black tracking-widest transition-all", activeSubTab === "dotd" ? "border-b-2 border-brand text-white" : "text-gray-500")}
        >
          DOTD VOTE
        </button>
        <button 
          onClick={() => setActiveSubTab("bingo")}
          className={cn("pb-3 pt-2 text-xs font-black tracking-widest transition-all", activeSubTab === "bingo" ? "border-b-2 border-brand text-white" : "text-gray-500")}
        >
          RACE BINGO
        </button>
        <button 
          onClick={onOpenWeatherRoom}
          className="pb-3 pt-2 text-xs font-black tracking-widest text-blue-400 flex items-center gap-1"
        >
          <CloudRain size={14} /> WEATHER
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeSubTab === "timing" && (
          <motion.div 
            key="timing"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="space-y-1"
          >
            <div className="flex items-center px-4 py-2 text-[10px] font-bold text-gray-500 uppercase tracking-tighter border-b border-white/5">
              <div className="w-8">Pos</div>
              <div className="w-12 ml-2">Drv</div>
              <div className="flex-1 px-4">Points</div>
              <div className="w-16 text-center">Wins</div>
            </div>
            
            <React.Fragment>
              {(standings?.data || []).map((d) => (
                <div key={d.Driver.driverId} className="flex items-center px-4 py-3 border-b border-white/5 hover:bg-white/5 transition-colors">
                  <div className="w-8 font-black text-lg italic text-gray-400">{d.position}</div>
                  <div className="w-1 h-8 rounded-full ml-1 mr-2 bg-brand"></div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                      <span className="font-black text-sm text-white">{d.Driver.code || d.Driver.familyName.substring(0, 3).toUpperCase()}</span>
                      {parseInt(d.points) > 200 ? (
                        <div className="size-2 rounded-full bg-brand ring-2 ring-brand/20 shadow-[0_0_5px_rgba(232,0,45,0.8)]" title="80%+ Component Usage"></div>
                      ) : parseInt(d.points) > 100 ? (
                        <div className="size-2 rounded-full bg-yellow-500 ring-2 ring-yellow-500/20" title="60%+ Component Usage"></div>
                      ) : null}
                    </div>
                    <span className="text-[9px] text-gray-500 uppercase">{d.Constructors?.[0]?.name || "Unknown"}</span>
                  </div>
                  <div className="flex-1 px-4 text-xs font-mono text-gray-400">
                    {d.points} PTS
                  </div>
                  <div className="w-16 flex justify-center">
                    <span className="text-[10px] font-black">{d.wins}</span>
                  </div>
                </div>
              ))}
            </React.Fragment>
            <LastUpdated timestamp={standings?.lastUpdated || null} />
          </motion.div>
        )}

        {activeSubTab === "dotd" && (
          <motion.div 
            key="dotd"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="flex flex-col gap-6"
          >
            {!showUnsungHero ? (
              <>
                <DOTDVoting 
                  drivers={standings?.data || []}
                  onVote={(driverId, reasons) => saveLiveDOTDVote(currentRaceId, { driverId, reasons: reasons || [] })}
                  initialVote={liveVote}
                  title="Paddock Vote"
                  subtitle="Live DOTD Voting • Lap 42"
                  showStats={true}
                  livePercentages={livePercentages}
                  topReasons={topReasons}
                />
                <button 
                  onClick={() => setShowUnsungHero(true)}
                  className="w-full py-4 border border-white/10 text-gray-500 rounded-full font-black uppercase text-[10px] tracking-widest"
                >
                  Switch to Unsung Hero Vote
                </button>
              </>
            ) : (
              <>
                <DOTDVoting 
                  drivers={standings?.data || []}
                  onVote={(driverId) => saveUnsungHeroVote(currentRaceId, driverId)}
                  initialVote={unsungHeroVote}
                  title="Unsung Hero"
                  subtitle="Best drive relative to car pace?"
                  filterMidfield={true}
                  isLocked={!!unsungHeroVote}
                />
                <button 
                  onClick={() => setShowUnsungHero(false)}
                  className="w-full py-4 border border-white/10 text-gray-500 rounded-full font-black uppercase text-[10px] tracking-widest"
                >
                  Back to Paddock Vote
                </button>
              </>
            )}
          </motion.div>
        )}

        {activeSubTab === "bingo" && (
          <motion.div 
            key="bingo"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/5">
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-white">Race Bingo</h4>
                <p className="text-[10px] text-gray-500 font-bold uppercase mt-1">Mark events as they happen!</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-brand uppercase tracking-widest">Bingo XP</p>
                <p className="text-sm font-black text-white">{stats.bingoXP || 0}</p>
              </div>
            </div>

            {bingoCard ? (
              <BingoCard 
                card={bingoCard}
                raceName="Monaco Grand Prix"
                isLive={isRaceLive}
                onMarkCell={(r, c, xp, isLine, isFullHouse, lineId) => {
                  if (!isRaceLive) {
                    setBingoToast(`Race starts in ${Math.ceil((raceStartTime.getTime() - Date.now()) / 3600000)}h`);
                    setTimeout(() => setBingoToast(null), 3000);
                    return;
                  }
                  markBingoCell(currentRaceId, r, c, xp, isLine, isFullHouse, lineId);
                }}
                teamColor={teamPerformance[stats.favoriteTeam || "ferrari"]?.primaryColour}
              />
            ) : (
              <div className="py-20 text-center">
                <div className="animate-pulse bg-white/5 rounded-2xl h-48 w-full" />
              </div>
            )}

            <AnimatePresence>
              {bingoToast && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-brand text-white px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest shadow-xl z-[1000]"
                >
                  {bingoToast}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedTeam && (
          <div className="fixed inset-0 z-[300] flex items-end justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedTeam(null)}>
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-md bg-dark-bg border border-white/10 rounded-t-[2.5rem] p-6 pb-12 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-12 h-1.5 bg-white/10 rounded-full mx-auto mb-8" />
              <TeamPerformanceCard team={selectedTeam} />
              <button 
                onClick={() => setSelectedTeam(null)}
                className="mt-8 w-full py-4 bg-white/5 border border-white/10 rounded-full text-xs font-black uppercase tracking-widest text-gray-500"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default RaceScreen;
