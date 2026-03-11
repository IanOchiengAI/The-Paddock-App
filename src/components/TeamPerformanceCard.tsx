import React from "react";
import { TeamPerformance } from "../types";
import { cn } from "../utils/cn";
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Info,
  ShieldCheck,
  Trophy,
  Target,
  AlertCircle
} from "lucide-react";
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
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface TeamPerformanceCardProps {
  team: TeamPerformance;
  condensed?: boolean;
}

export const TeamPerformanceCard: React.FC<TeamPerformanceCardProps> = ({ team, condensed = false }) => {
  const s25 = team.seasons[2025];
  const s26 = team.seasons[2026];
  const raceCount26 = s26.raceByRace.length || 1; // Avoid division by zero
  
  // Benchmark 2025: (Total 2025 / 24) * current 2026 race count
  const benchmarkFactor = raceCount26 / 24;
  
  const getBenchmark = (val: number) => val * benchmarkFactor;

  const metrics = [
    { label: "Wins", key: "wins" as const, val26: s26.wins, val25: getBenchmark(s25.wins) },
    { label: "Podiums", key: "podiums" as const, val26: s26.podiums, val25: getBenchmark(s25.podiums) },
    { label: "Poles", key: "poles" as const, val26: s26.poles, val25: getBenchmark(s25.poles) },
    { label: "Points", key: "totalPoints" as const, val26: s26.totalPoints, val25: getBenchmark(s25.totalPoints) },
    { label: "Avg Finish", key: "avgFinishPosition" as const, val26: s26.avgFinishPosition, val25: s25.avgFinishPosition, inverse: true },
    { label: "Reliability %", key: "reliabilityScore" as const, val26: s26.reliabilityScore, val25: s25.reliabilityScore },
    { label: "DNFs", key: "dnfs" as const, val26: s26.dnfs, val25: getBenchmark(s25.dnfs), inverse: true },
  ];

  const renderDelta = (val26: number, val25: number, inverse = false) => {
    const diff = val26 - val25;
    if (Math.abs(diff) < 0.1) return <Minus size={12} className="text-gray-500" />;
    
    const isImproving = inverse ? diff < 0 : diff > 0;
    
    return (
      <div className={cn("flex items-center gap-0.5 text-[10px] font-black", isImproving ? "text-emerald-500" : "text-brand")}>
        {isImproving ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
        {Math.abs(diff).toFixed(1)}
      </div>
    );
  };

  const chartData = {
    labels: Array.from({ length: 24 }, (_, i) => i + 1),
    datasets: [
      {
        label: '2025 (Benchmark)',
        data: s25.raceByRace.reduce((acc: number[], curr, i) => {
          const prev = acc.length > 0 ? acc[acc.length - 1] : 0;
          acc.push(prev + curr);
          return acc;
        }, []),
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderDash: [5, 5],
        borderWidth: 1,
        pointRadius: 0,
        tension: 0.4,
      },
      {
        label: '2026',
        data: s26.raceByRace.reduce((acc: number[], curr, i) => {
          const prev = acc.length > 0 ? acc[acc.length - 1] : 0;
          acc.push(prev + curr);
          return acc;
        }, []),
        borderColor: team.primaryColour,
        backgroundColor: `${team.primaryColour}20`,
        fill: true,
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.4,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false }
    },
    scales: {
      x: { display: false },
      y: { display: false }
    }
  };

  if (condensed) {
    return (
      <div className="min-w-[200px] bg-card-bg rounded-2xl border-l-4 overflow-hidden flex flex-col" style={{ borderLeftColor: team.primaryColour }}>
        <div className="p-4 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="size-6 rounded bg-white/5 flex items-center justify-center">
              <ShieldCheck size={14} style={{ color: team.primaryColour }} />
            </div>
            <span className="text-xs font-black uppercase italic truncate">{team.name}</span>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col">
              <span className="text-[8px] text-gray-500 uppercase font-bold">Wins</span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black">{s26.wins}</span>
                {renderDelta(s26.wins, getBenchmark(s25.wins))}
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] text-gray-500 uppercase font-bold">Points</span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black">{s26.totalPoints}</span>
                {renderDelta(s26.totalPoints, getBenchmark(s25.totalPoints))}
              </div>
            </div>
          </div>
        </div>
        <div className="h-[40px] w-full mt-auto">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-card-bg rounded-3xl border-l-4 overflow-hidden flex flex-col shadow-2xl" style={{ borderLeftColor: team.primaryColour }}>
      <div className="p-6 flex flex-col gap-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-4">
            <div className="size-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
              <Trophy size={24} style={{ color: team.primaryColour }} />
            </div>
            <div>
              <h2 className="text-xl font-black italic uppercase leading-none">{team.name}</h2>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[9px] font-black uppercase tracking-widest bg-white/5 px-2 py-1 rounded border border-white/5 text-gray-400">
                  PU: {team.powerUnit}
                </span>
                {team.lastUpdated && (
                  <span className="text-[8px] text-gray-600 font-bold uppercase">Updated: {team.lastUpdated}</span>
                )}
              </div>
            </div>
          </div>
          <div className="size-8 rounded-full bg-white/5 flex items-center justify-center cursor-help group relative">
            <Info size={14} className="text-gray-500" />
            <div className="absolute top-full right-0 mt-2 w-48 p-3 bg-black border border-white/10 rounded-xl text-[9px] text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none">
              Comparing 2026 actuals against 2025 race-for-race benchmarks.
            </div>
          </div>
        </div>

        {/* Stats Table */}
        <div className="bg-white/5 rounded-2xl border border-white/5 overflow-hidden">
          <div className="grid grid-cols-4 px-4 py-2 bg-white/5 border-b border-white/5">
            <span className="text-[8px] text-gray-500 uppercase font-black">Metric</span>
            <span className="text-[8px] text-gray-500 uppercase font-black text-center">2025*</span>
            <span className="text-[8px] text-gray-500 uppercase font-black text-center">2026</span>
            <span className="text-[8px] text-gray-500 uppercase font-black text-right">Delta</span>
          </div>
          <div className="divide-y divide-white/5">
            {metrics.map(m => (
              <div key={m.label} className="grid grid-cols-4 px-4 py-3 items-center hover:bg-white/5 transition-colors">
                <span className="text-[10px] font-bold text-gray-400 uppercase">{m.label}</span>
                <span className="text-[10px] font-black text-center text-gray-500">{m.val25.toFixed(m.key === 'totalPoints' ? 0 : 1)}</span>
                <span className="text-[10px] font-black text-center text-white">{m.val26.toFixed(m.key === 'totalPoints' ? 0 : 1)}</span>
                <div className="flex justify-end">
                  {renderDelta(m.val26, m.val25, m.inverse)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart Section */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">Cumulative Points Progression</span>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-0.5 bg-white/20 border-t border-dashed" />
                <span className="text-[8px] text-gray-500 uppercase font-bold">2025</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-0.5" style={{ backgroundColor: team.primaryColour }} />
                <span className="text-[8px] text-gray-500 uppercase font-bold">2026</span>
              </div>
            </div>
          </div>
          <div className="h-[80px] w-full bg-white/5 rounded-2xl p-4">
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};
