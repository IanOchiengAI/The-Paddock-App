import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Wind, 
  BatteryCharging, 
  AlertTriangle, 
  Timer, 
  Zap, 
  Trophy, 
  History, 
  Info,
  ChevronRight,
  Lock
} from "lucide-react";
import { Circuit } from "../types";
import { cn } from "../utils/cn";

interface CircuitDNACardProps {
  circuit: Circuit;
  isCondensed?: boolean;
  onUnlock?: (id: string) => void;
  accentColor?: string;
  onTriggerLesson?: (lessonId: string) => void;
}

const StatGauge = ({ 
  label, 
  value, 
  maxValue = 10, 
  unit = "", 
  color = "brand",
  delay = 0 
}: { 
  label: string; 
  value: number; 
  maxValue?: number; 
  unit?: string; 
  color?: string;
  delay?: number;
}) => {
  const percentage = (value / maxValue) * 100;
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getColorClass = () => {
    if (color === "overtaking") {
      if (value > 7) return "stroke-red-500";
      if (value > 4) return "stroke-amber-500";
      return "stroke-emerald-500";
    }
    if (color === "tyre") {
      return value > 7 ? "stroke-red-500" : "stroke-brand";
    }
    if (color === "weather") return "stroke-blue-500";
    return "stroke-brand";
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative size-14 flex items-center justify-center">
        <svg className="size-full -rotate-90">
          <circle
            cx="28"
            cy="28"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="3"
            className="text-white/5"
          />
          <motion.circle
            cx="28"
            cy="28"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.8, delay, ease: "easeOut" }}
            className={getColorClass()}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-black text-white">{value}{unit}</span>
        </div>
      </div>
      <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest text-center leading-tight">{label}</span>
    </div>
  );
};

export const CircuitDNACard: React.FC<CircuitDNACardProps> = ({ 
  circuit, 
  isCondensed = false, 
  onUnlock,
  accentColor = "#E8002D",
  onTriggerLesson
}) => {
  useEffect(() => {
    if (!isCondensed && onUnlock) {
      onUnlock(circuit.id);
      
      // Trigger circuit specific lesson
      if (onTriggerLesson) {
        if (circuit.id === "monaco") onTriggerLesson("monaco_dna");
        else if (circuit.id === "spa") onTriggerLesson("spa_dna");
        else if (circuit.id === "monza") onTriggerLesson("monza_dna");
      }
    }
  }, [circuit.id, isCondensed, onUnlock, onTriggerLesson]);

  if (isCondensed) {
    return (
      <div className="relative overflow-hidden bg-card-bg rounded-2xl border border-white/5 shadow-xl group cursor-pointer active:scale-[0.98] transition-all">
        {/* Background Watermark */}
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
          <svg viewBox="0 0 100 100" className="size-32 stroke-white fill-none stroke-[2]">
            <path d={circuit.svgPath || "M 20 20 L 80 20 L 80 80 L 20 80 Z"} />
          </svg>
        </div>

        <div 
          className="p-5"
          style={{ background: `linear-gradient(135deg, ${accentColor}20 0%, transparent 100%)` }}
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{circuit.flag}</span>
                <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">{circuit.country}</span>
              </div>
              <h3 className="text-xl font-black italic uppercase text-white leading-none">{circuit.name}</h3>
              <p className="text-[10px] font-bold text-brand uppercase tracking-widest mt-1">Round {circuit.round} of 24</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="flex flex-col">
              <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest mb-1">Overtaking</span>
              <div className="flex items-center gap-2">
                <div className={cn(
                  "size-2 rounded-full",
                  circuit.dnaStats.overtakingDifficulty > 7 ? "bg-red-500" : 
                  circuit.dnaStats.overtakingDifficulty > 4 ? "bg-amber-500" : "bg-emerald-500"
                )} />
                <span className="text-sm font-black text-white">{circuit.dnaStats.overtakingDifficulty}/10</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest mb-1">Safety Car</span>
              <div className="flex items-center gap-2">
                <AlertTriangle size={12} className="text-amber-500" />
                <span className="text-sm font-black text-white">{circuit.dnaStats.safetyCar5YearAvg}%</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest mb-1">Pit Stops</span>
              <div className="flex items-center gap-2">
                <Timer size={12} className="text-brand" />
                <span className="text-sm font-black text-white">{circuit.dnaStats.avgPitStops}</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6 flex items-center justify-between">
            <p className="text-[10px] font-bold text-gray-400 italic line-clamp-1 pr-4">"{circuit.fastFact}"</p>
            <div className="size-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
              <ChevronRight size={16} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Top Section */}
      <div 
        className="relative overflow-hidden rounded-3xl p-8 min-h-[220px] flex flex-col justify-end"
        style={{ background: `linear-gradient(135deg, ${accentColor} 0%, ${accentColor}dd 100%)` }}
      >
        {/* Background Watermark */}
        <div className="absolute inset-0 opacity-20 flex items-center justify-center pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-[80%] stroke-white fill-none stroke-[1.5]">
            <motion.path 
              d={circuit.svgPath || "M 20 20 L 80 20 L 80 80 L 20 80 Z"} 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </svg>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{circuit.flag}</span>
            <span className="text-xs font-black text-white/80 uppercase tracking-[0.2em]">{circuit.country}</span>
          </div>
          <h2 className="text-4xl font-black italic uppercase text-white leading-none mb-2">{circuit.name}</h2>
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-white/60 uppercase tracking-widest">Round {circuit.round} of 24</span>
            <div className="h-1 w-1 rounded-full bg-white/40" />
            <span className="text-xs font-bold text-white/60 uppercase tracking-widest">{circuit.circuitLength}km</span>
          </div>
        </div>
      </div>

      {/* Middle Section: Stats Grid */}
      <div className="bg-card-bg rounded-3xl p-6 border border-white/5">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-6 flex items-center gap-2">
          <Zap size={12} className="text-brand" />
          Circuit DNA Profile
        </h3>
        <div className="grid grid-cols-3 gap-y-8">
          <StatGauge label="Overtaking" value={circuit.dnaStats.overtakingDifficulty} color="overtaking" delay={0.1} />
          <StatGauge label="Tyre Wear" value={circuit.dnaStats.tyreWear} color="tyre" delay={0.2} />
          <StatGauge label="Weather" value={circuit.dnaStats.weatherWildcard} color="weather" delay={0.3} />
          <StatGauge label="DRS Zones" value={circuit.dnaStats.drsZones} maxValue={4} delay={0.4} />
          <StatGauge label="Safety Car" value={circuit.dnaStats.safetyCar5YearAvg} unit="%" delay={0.5} />
          <StatGauge label="Avg Pit Stops" value={circuit.dnaStats.avgPitStops} maxValue={4} delay={0.6} />
        </div>
      </div>

      {/* Bottom Section: Insights */}
      <div className="space-y-4">
        {/* The Stat */}
        <div className="bg-brand/5 border border-brand/20 rounded-2xl p-5">
          <span className="text-[8px] font-black text-brand uppercase tracking-[0.2em] mb-2 block">The Defining Stat</span>
          <p className="text-lg font-black italic text-white leading-tight">"{circuit.theOneStatThatDefinesThisCircuit}"</p>
        </div>

        {/* Strategy & Fact */}
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-2 mb-3">
              <BatteryCharging size={14} className="text-emerald-500" />
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Strategy Insight</span>
            </div>
            <p className="text-sm text-gray-400 italic leading-relaxed">{circuit.strategyInsight}</p>
          </div>
          
          <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-2 mb-3">
              <Info size={14} className="text-blue-500" />
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Fast Fact</span>
            </div>
            <p className="text-sm text-white leading-relaxed">{circuit.fastFact}</p>
          </div>
        </div>

        {/* Last 5 Winners */}
        <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
          <div className="flex items-center gap-2 mb-6">
            <History size={14} className="text-brand" />
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Last 5 Winners</span>
          </div>
          <div className="flex justify-between items-end gap-2">
            {circuit.last5Results.map((res, i) => (
              <div key={res.year} className="flex flex-col items-center gap-2 flex-1">
                <div className="relative group">
                  <div className="size-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                    <div 
                      className="absolute inset-0 opacity-20" 
                      style={{ backgroundColor: res.team.toLowerCase().includes('ferrari') ? '#E8002D' : res.team.toLowerCase().includes('red bull') ? '#0600EF' : '#00D2BE' }} 
                    />
                    <span className="text-[10px] font-black text-white">{res.winner?.[0] || "W"}</span>
                  </div>
                  {/* Tooltip-like info */}
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black border border-white/10 px-2 py-1 rounded text-[8px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    P{res.startPos} Start
                  </div>
                </div>
                <span className="text-[8px] font-black text-gray-500">{res.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
