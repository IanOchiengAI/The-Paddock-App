import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Trophy,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Minus,
  Info,
  Award,
  Target,
  Zap,
  AlertTriangle,
  BarChart3,
  BookOpen,
  GraduationCap,
} from "lucide-react";
import {
  ErgastDriverStanding,
  ErgastConstructorStanding,
  TeamPerformance,
} from "../types";
import { F1_TEAMS } from "../constants";
import { cn } from "../utils/cn";
import { SillySeasonBoard } from "./SillySeasonBoard";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

interface F1StandingsProps {
  driverStandings: ErgastDriverStanding[] | null;
  constructorStandings: ErgastConstructorStanding[] | null;
  prevDriverStandings: ErgastDriverStanding[] | null;
  prevConstructorStandings: ErgastConstructorStanding[] | null;
  lastRace?: { round: string; raceName: string };
  teamPerformance: Record<string, TeamPerformance>;
  onNavigateToConstructor: (teamId: string) => void;
  onViewTeamComparison: (teamId: string) => void;
  favoriteDriverId?: string;
  onFavoriteDriverChange?: (driverId: string | null) => void;
}

const getTeamColor = (teamName: string) => {
  const team = F1_TEAMS.find(
    (t) =>
      teamName.toLowerCase().includes(t.name.toLowerCase()) ||
      t.name.toLowerCase().includes(teamName.toLowerCase()) ||
      (teamName.toLowerCase() === "rb" && t.id === "rb") ||
      (teamName.toLowerCase() === "racing bulls" && t.id === "rb") ||
      (teamName.toLowerCase() === "sauber" && t.id === "audi"),
  );
  return team?.color || "#555555";
};

const getTeamId = (teamName: string) => {
  const team = F1_TEAMS.find(
    (t) =>
      teamName.toLowerCase().includes(t.name.toLowerCase()) ||
      t.name.toLowerCase().includes(teamName.toLowerCase()) ||
      (teamName.toLowerCase() === "rb" && t.id === "rb") ||
      (teamName.toLowerCase() === "racing bulls" && t.id === "rb") ||
      (teamName.toLowerCase() === "sauber" && t.id === "audi"),
  );
  return team?.id || "unknown";
};

const PositionChange = ({
  current,
  prev,
}: {
  current: number;
  prev: number | undefined;
}) => {
  if (prev === undefined) return <Minus size={16} className="text-gray-500" />;
  const diff = prev - current;
  if (diff > 0)
    return (
      <span className="text-emerald-500 flex items-center gap-0.5 text-[10px] font-black">
        <TrendingUp size={12} />
        {diff}
      </span>
    );
  if (diff < 0)
    return (
      <span className="text-brand flex items-center gap-0.5 text-[10px] font-black">
        <TrendingDown size={12} />
        {Math.abs(diff)}
      </span>
    );
  return <Minus size={16} className="text-gray-500" />;
};

const Sparkline = ({
  data,
  color,
  height = 32,
  width = 80,
}: {
  data: number[];
  color: string;
  height?: number;
  width?: number;
}) => {
  const chartData = {
    labels: data.map((_, i) => i),
    datasets: [
      {
        data: data.reduce((acc: number[], curr, i) => {
          acc.push((acc[i - 1] || 0) + curr);
          return acc;
        }, []),
        borderColor: color,
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.4,
        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: { x: { display: false }, y: { display: false } },
  };

  return (
    <div style={{ width, height }}>
      <Line data={chartData} options={options} />
    </div>
  );
};

export const F1Standings = ({
  driverStandings,
  constructorStandings,
  prevDriverStandings,
  prevConstructorStandings,
  lastRace,
  teamPerformance,
  onNavigateToConstructor,
  onViewTeamComparison,
  favoriteDriverId,
  onFavoriteDriverChange,
}: F1StandingsProps) => {
  const [activeTab, setActiveTab] = useState<
    "friends" | "global" | "drivers" | "constructors" | "sillyseason"
  >("drivers");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const driverStandingsWithPrev = useMemo(() => {
    if (!driverStandings) return null;
    return driverStandings.map((d) => {
      const prev = prevDriverStandings?.find(
        (pd) => pd.Driver.driverId === d.Driver.driverId,
      );
      return { ...d, prevPosition: prev ? parseInt(prev.position) : undefined };
    });
  }, [driverStandings, prevDriverStandings]);

  const constructorStandingsWithPrev = useMemo(() => {
    if (!constructorStandings) return null;
    return constructorStandings.map((c) => {
      const prev = prevConstructorStandings?.find(
        (pc) => pc.Constructor.constructorId === c.Constructor.constructorId,
      );
      return { ...c, prevPosition: prev ? parseInt(prev.position) : undefined };
    });
  }, [constructorStandings, prevConstructorStandings]);

  const renderDriverRow = (d: any, idx: number) => {
    const isExpanded = expandedId === d.Driver.driverId;
    const pos = parseInt(d.position);
    const teamColor = getTeamColor(d.Constructors?.[0]?.name || "Unknown");
    const teamId = getTeamId(d.Constructors?.[0]?.name || "Unknown");
    const gap =
      pos === 1
        ? "LEADER"
        : `– ${parseFloat(driverStandings?.[0]?.points || "0") - parseFloat(d.points)} pts`;
    const isFavorite = favoriteDriverId === d.Driver.driverId;

    return (
      <div
        key={d.Driver.driverId || `driver-${idx}`}
        className="border-b border-[#2A2A2A] last:border-0"
      >
        <div
          onClick={() => setExpandedId(isExpanded ? null : d.Driver.driverId)}
          className={cn(
            "h-[70px] flex items-center px-4 transition-all cursor-pointer relative",
            pos === 1 && "shadow-[-4px_0_12px_rgba(201,168,76,0.3)]",
            pos === 2 && "shadow-[-4px_0_12px_rgba(170,170,170,0.2)]",
            pos === 3 && "shadow-[-4px_0_12px_rgba(205,127,50,0.2)]",
            isExpanded && "bg-[#111111]",
            isFavorite && "bg-brand/10 ring-1 ring-brand/30",
          )}
        >
          <div className="flex items-center gap-4 w-[60px]">
            <span
              className={cn(
                "text-2xl font-black italic",
                pos === 1
                  ? "text-[#C9A84C]"
                  : pos === 2
                    ? "text-[#AAAAAA]"
                    : pos === 3
                      ? "text-[#CD7F32]"
                      : pos <= 10
                        ? "text-white"
                        : "text-[#666666]",
              )}
            >
              {pos}
            </span>
            <div
              className="w-1 h-full absolute left-[52px] top-0"
              style={{ backgroundColor: teamColor }}
            />
          </div>

          <div className="flex-1 ml-4">
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-[#AAAAAA] uppercase font-bold">
                {d.Driver.givenName}
              </span>
              <span className="text-xs">{isFavorite ? "★" : "🏁"}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-black text-white uppercase italic">
                {d.Driver.familyName}
              </span>
              {isFavorite && (
                <span className="rounded bg-brand px-1.5 py-0.5 text-[8px] font-black uppercase tracking-widest text-white">
                  Favourite
                </span>
              )}
            </div>
            <span className="text-[10px] text-[#555555] uppercase font-bold">
              {d.Constructors?.[0]?.name || "Unknown"}
            </span>
          </div>

          <button
            type="button"
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Remove ${d.Driver.givenName} ${d.Driver.familyName} as favourite driver`
                : `Set ${d.Driver.givenName} ${d.Driver.familyName} as favourite driver`
            }
            onClick={(event) => {
              event.stopPropagation();
              onFavoriteDriverChange?.(isFavorite ? null : d.Driver.driverId);
            }}
            className={cn(
              "mr-4 hidden sm:flex items-center gap-1 rounded px-2 py-1 text-[9px] font-black uppercase tracking-widest transition-all",
              isFavorite
                ? "bg-brand text-white"
                : "bg-white/5 text-gray-500 hover:bg-white/10 hover:text-white",
            )}
          >
            <Award size={12} />
            {isFavorite ? "Remove" : "Set"}
          </button>

          <div className="text-right mr-6">
            <p className="text-lg font-black text-white">{d.points}</p>
            <p
              className={cn(
                "text-[10px] font-bold uppercase",
                pos === 1 ? "text-brand" : "text-[#AAAAAA]",
              )}
            >
              {gap}
            </p>
          </div>

          <div className="w-8 flex justify-center">
            <PositionChange current={pos} prev={d.prevPosition} />
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 160, opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-[#111111] px-6"
            >
              <div className="py-4 grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Trophy size={14} className="text-yellow-500" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase">
                      Wins: <span className="text-white ml-1">{d.wins}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award size={14} className="text-brand" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase">
                      Podiums:{" "}
                      <span className="text-white ml-1">
                        {teamPerformance[teamId]?.seasons[2026].podiums || 0}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Target size={14} className="text-blue-400" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase">
                      Poles:{" "}
                      <span className="text-white ml-1">
                        {teamPerformance[teamId]?.seasons[2026].poles || 0}
                      </span>
                    </span>
                  </div>
                </div>
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() =>
                      onFavoriteDriverChange?.(
                        isFavorite ? null : d.Driver.driverId,
                      )
                    }
                    className={cn(
                      "w-full rounded-lg border px-3 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                      isFavorite
                        ? "border-brand bg-brand/10 text-brand"
                        : "border-white/10 bg-white/5 text-white hover:border-brand/50",
                    )}
                  >
                    {isFavorite
                      ? "Remove Favourite Driver"
                      : "Set Favourite Driver"}
                  </button>
                  <div>
                    <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-2">
                      Last 3 Races
                    </p>
                    <div className="flex gap-1.5">
                      {(
                        teamPerformance[teamId]?.seasons[2026].raceByRace.slice(
                          -3,
                        ) || [0, 0, 0]
                      ).map((pts, i) => (
                        <div
                          key={i}
                          className={cn(
                            "size-6 rounded flex items-center justify-center text-[10px] font-black",
                            pts >= 15
                              ? "bg-emerald-500/20 text-emerald-500 border border-emerald-500/30"
                              : pts >= 8
                                ? "bg-yellow-500/20 text-yellow-500 border border-yellow-500/30"
                                : "bg-brand/20 text-brand border border-brand/30",
                          )}
                        >
                          {pts}
                        </div>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => onNavigateToConstructor(teamId)}
                    className="text-[10px] font-black text-brand uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    View Team <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const renderConstructorRow = (c: any, idx: number) => {
    const isExpanded = expandedId === c.Constructor.constructorId;
    const pos = parseInt(c.position);
    const teamColor = getTeamColor(c.Constructor.name);
    const teamId = getTeamId(c.Constructor.name);
    const gap =
      pos === 1
        ? "LEADER"
        : `– ${parseFloat(constructorStandings?.[0]?.points || "0") - parseFloat(c.points)} pts`;
    const performance = teamPerformance[teamId];

    return (
      <div
        key={c.Constructor.constructorId || `constructor-${idx}`}
        className="border-b border-[#2A2A2A] last:border-0"
      >
        <div
          onClick={() =>
            setExpandedId(isExpanded ? null : c.Constructor.constructorId)
          }
          className={cn(
            "h-[100px] flex items-center px-4 transition-all cursor-pointer relative",
            pos === 1 && "shadow-[-4px_0_12px_rgba(201,168,76,0.3)]",
            isExpanded && "bg-[#111111]",
          )}
        >
          <div className="flex items-center gap-4 w-[60px]">
            <span
              className={cn(
                "text-2xl font-black italic",
                pos === 1
                  ? "text-[#C9A84C]"
                  : pos === 2
                    ? "text-[#AAAAAA]"
                    : pos === 3
                      ? "text-[#CD7F32]"
                      : "text-white",
              )}
            >
              {pos}
            </span>
            <div
              className="w-1.5 h-full absolute left-[52px] top-0"
              style={{ backgroundColor: teamColor }}
            />
          </div>

          <div className="flex-1 ml-6">
            <h4 className="text-lg font-black text-white uppercase italic leading-tight">
              {c.Constructor.name}
            </h4>
            <p className="text-[10px] text-[#555555] font-bold uppercase mb-1">
              PU: {performance?.powerUnit || "Unknown"}
            </p>
            <p className="text-[11px] text-[#AAAAAA] font-medium">
              {teamId === "ferrari"
                ? "Leclerc · Hamilton"
                : teamId === "redbull"
                  ? "Verstappen · Perez"
                  : teamId === "mclaren"
                    ? "Norris · Piastri"
                    : "Drivers · TBA"}
            </p>
          </div>

          <div className="hidden sm:block mx-4">
            {performance && (
              <Sparkline
                data={performance.seasons[2026].raceByRace}
                color={teamColor}
              />
            )}
          </div>

          <div className="text-right mr-6">
            <p className="text-xl font-black text-white">{c.points}</p>
            <p
              className={cn(
                "text-[10px] font-bold uppercase",
                pos === 1 ? "text-brand" : "text-[#AAAAAA]",
              )}
            >
              {gap}
            </p>
          </div>

          <div className="w-8 flex justify-center">
            <PositionChange current={pos} prev={c.prevPosition} />
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 220, opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-[#111111] px-6"
            >
              <div className="py-6 space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col items-center p-2 bg-white/5 rounded-xl border border-white/5">
                    <Trophy size={14} className="text-yellow-500 mb-1" />
                    <span className="text-[10px] font-black text-white">
                      {c.wins}
                    </span>
                    <span className="text-[8px] text-gray-500 uppercase font-bold">
                      Wins
                    </span>
                  </div>
                  <div className="flex flex-col items-center p-2 bg-white/5 rounded-xl border border-white/5">
                    <Award size={14} className="text-brand mb-1" />
                    <span className="text-[10px] font-black text-white">
                      {performance?.seasons[2026].podiums || 0}
                    </span>
                    <span className="text-[8px] text-gray-500 uppercase font-bold">
                      Podiums
                    </span>
                  </div>
                  <div className="flex flex-col items-center p-2 bg-white/5 rounded-xl border border-white/5">
                    <AlertTriangle
                      size={14}
                      className={cn(
                        "mb-1",
                        (performance?.seasons[2026].dnfs || 0) > 1
                          ? "text-brand"
                          : "text-gray-500",
                      )}
                    />
                    <span className="text-[10px] font-black text-white">
                      {performance?.seasons[2026].dnfs || 0}
                    </span>
                    <span className="text-[8px] text-gray-500 uppercase font-bold">
                      DNFs
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-end mb-1">
                    <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">
                      Points Split
                    </span>
                    <span className="text-[9px] font-black text-white uppercase">
                      {c.points} Total
                    </span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full flex overflow-hidden">
                    <div
                      className="h-full"
                      style={{ width: "60%", backgroundColor: teamColor }}
                    />
                    <div
                      className="h-full opacity-60"
                      style={{ width: "40%", backgroundColor: teamColor }}
                    />
                  </div>
                  <div className="flex justify-between text-[8px] font-bold text-gray-400 uppercase">
                    <span>
                      Driver 1: {Math.round(parseFloat(c.points) * 0.6)} pts
                    </span>
                    <span>
                      Driver 2: {Math.round(parseFloat(c.points) * 0.4)} pts
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-[8px] text-gray-500 uppercase font-bold">
                      Best Result
                    </span>
                    <span className="text-[10px] font-black text-white">
                      {performance?.seasons[2026].bestRace || "N/A"}
                    </span>
                  </div>
                  <button
                    onClick={() => onViewTeamComparison(teamId)}
                    className="text-[10px] font-black text-brand uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    View Full Comparison <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="flex flex-col bg-[#0A0A0A] min-h-screen">
      <div className="sticky top-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/5 overflow-x-auto no-scrollbar">
        <div className="flex min-w-max">
          {["friends", "global", "drivers", "constructors", "sillyseason"].map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={cn(
                  "px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all relative whitespace-nowrap",
                  activeTab === tab ? "text-white" : "text-[#555555]",
                )}
              >
                {tab === "sillyseason" ? "Silly Season" : tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E8002D]"
                  />
                )}
              </button>
            ),
          )}
        </div>
      </div>

      {(activeTab === "drivers" || activeTab === "constructors") && (
        <div className="h-[60px] bg-[#1A1A1A] flex items-center justify-between px-6 shrink-0">
          <span className="text-[13px] font-black text-white uppercase tracking-[2px]">
            {activeTab === "drivers"
              ? "Drivers Championship"
              : "Constructors Championship"}
          </span>
          <span className="text-[12px] text-[#555555] font-bold">
            After Round {lastRace?.round || "X"} —{" "}
            {lastRace?.raceName || "Last Race"}
          </span>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        {activeTab === "drivers" && (
          <div className="pb-20">
            {!driverStandingsWithPrev ? (
              <div className="space-y-0">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="h-[70px] border-b border-[#2A2A2A] flex items-center px-4 animate-pulse"
                  >
                    <div className="w-8 h-8 bg-white/5 rounded mr-4" />
                    <div className="flex-1 space-y-2">
                      <div className="w-24 h-3 bg-white/5 rounded" />
                      <div className="w-32 h-4 bg-white/5 rounded" />
                    </div>
                    <div className="w-12 h-6 bg-white/5 rounded" />
                  </div>
                ))}
              </div>
            ) : driverStandingsWithPrev.length === 0 ? (
              <div className="py-20 text-center px-8">
                <BarChart3 size={48} className="text-gray-700 mx-auto mb-4" />
                <h3 className="text-lg font-black italic uppercase mb-2">
                  Season hasn't started yet
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  The 2026 World Championship standings will update here after
                  Round 1. Come back after the first race!
                </p>
              </div>
            ) : (
              <div className="flex flex-col">
                <div key="driver-list" className="flex flex-col">
                  {driverStandingsWithPrev.map((d, i) => renderDriverRow(d, i))}
                </div>
                <div key="driver-footer" className="py-8 text-center">
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                    Next update after {lastRace?.raceName || "Next Race"}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "constructors" && (
          <div className="pb-20">
            {!constructorStandingsWithPrev ? (
              <div className="space-y-0">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="h-[100px] border-b border-[#2A2A2A] flex items-center px-4 animate-pulse"
                  >
                    <div className="w-8 h-8 bg-white/5 rounded mr-4" />
                    <div className="flex-1 space-y-2">
                      <div className="w-32 h-4 bg-white/5 rounded" />
                      <div className="w-24 h-3 bg-white/5 rounded" />
                    </div>
                    <div className="w-16 h-8 bg-white/5 rounded" />
                  </div>
                ))}
              </div>
            ) : constructorStandingsWithPrev.length === 0 ? (
              <div className="py-20 text-center px-8">
                <BarChart3 size={48} className="text-gray-700 mx-auto mb-4" />
                <h3 className="text-lg font-black italic uppercase mb-2">
                  Season hasn't started yet
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  The 2026 Constructors standings will update here after Round
                  1.
                </p>
              </div>
            ) : (
              <div className="flex flex-col">
                <div key="constructor-list" className="flex flex-col">
                  {constructorStandingsWithPrev.map((c, i) =>
                    renderConstructorRow(c, i),
                  )}
                </div>
                <div key="constructor-footer" className="py-8 text-center">
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                    Next update after {lastRace?.raceName || "Next Race"}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {(activeTab === "friends" || activeTab === "global") && (
          <div className="p-6">
            <p className="text-gray-500 text-center py-20 uppercase font-black text-xs tracking-widest">
              {activeTab} Leaderboard content...
            </p>
          </div>
        )}

        {activeTab === "sillyseason" && (
          <div className="p-6">
            <SillySeasonBoard />
          </div>
        )}
      </div>
    </div>
  );
};
