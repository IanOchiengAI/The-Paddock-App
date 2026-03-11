import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trophy, 
  ChevronRight, 
  ChevronLeft, 
  Play, 
  Plus, 
  Trash2, 
  Info, 
  AlertTriangle, 
  CheckCircle2,
  Settings2,
  History,
  TrendingUp,
  Zap
} from "lucide-react";
import { Circuit, Driver } from "../types";
import { COMPOUNDS, TyreCompound } from "../data/tyreData";
import { simulateStrategy, SimulationResult } from "../services/strategySimulator";

interface TyreStrategySimulatorProps {
  circuit: Circuit;
  drivers: Driver[];
  onComplete: (result: SimulationResult, driver: Driver) => void;
  onClose: () => void;
  initialDriverId?: string;
}

const STEPS = [
  { id: 1, label: "Pick Driver" },
  { id: 2, label: "Build Strategy" },
  { id: 3, label: "Results" }
];

export const TyreStrategySimulator: React.FC<TyreStrategySimulatorProps> = ({
  circuit,
  drivers,
  onComplete,
  onClose,
  initialDriverId
}) => {
  const [step, setStep] = useState(1);
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(
    drivers.find(d => d.id === initialDriverId) || null
  );
  const [pitStops, setPitStops] = useState<{ lap: number; compound: string }[]>([]);
  const [startCompound, setStartCompound] = useState<string>("medium");
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);

  // Derived state for timeline
  const totalLaps = circuit.laps;
  
  const stints = useMemo(() => {
    const result = [];
    let currentLap = 1;
    
    // Start stint
    const nextStopLap = pitStops.length > 0 ? pitStops[0].lap : totalLaps + 1;
    result.push({
      start: 1,
      end: nextStopLap - 1,
      compound: startCompound,
      length: nextStopLap - 1
    });

    // Subsequent stints
    for (let i = 0; i < pitStops.length; i++) {
      const start = pitStops[i].lap;
      const end = i < pitStops.length - 1 ? pitStops[i+1].lap - 1 : totalLaps;
      result.push({
        start,
        end,
        compound: pitStops[i].compound,
        length: end - start + 1
      });
    }
    
    return result;
  }, [pitStops, startCompound, totalLaps]);

  const handleAddPitStop = () => {
    if (pitStops.length >= 3) return;
    
    const lastLap = pitStops.length > 0 ? pitStops[pitStops.length - 1].lap : 1;
    const newLap = Math.min(totalLaps, lastLap + 15);
    
    setPitStops([...pitStops, { lap: newLap, compound: "hard" }]);
  };

  const handleRemovePitStop = (index: number) => {
    const newStops = [...pitStops];
    newStops.splice(index, 1);
    setPitStops(newStops);
  };

  const handleUpdatePitStop = (index: number, updates: Partial<{ lap: number; compound: string }>) => {
    const newStops = [...pitStops];
    newStops[index] = { ...newStops[index], ...updates };
    // Sort by lap
    newStops.sort((a, b) => a.lap - b.lap);
    setPitStops(newStops);
  };

  const runSimulation = async () => {
    if (!selectedDriver) return;
    
    setIsSimulating(true);
    // Simulate some loading time for "calculation"
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const result = simulateStrategy({
      driverStartPosition: parseInt(selectedDriver.grid || "10"),
      totalLaps: circuit.laps,
      pitStops,
      startCompound,
      circuit,
      fieldStrength: 8 // Default field strength for now
    });
    
    setSimulationResult(result);
    setIsSimulating(false);
    setStep(3);
  };

  const getCompoundColor = (id: string) => COMPOUNDS[id]?.colour || "#999";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Settings2 className="w-6 h-6 text-emerald-500" />
              Tyre Strategy Simulator
            </h2>
            <p className="text-zinc-400 text-sm mt-1">
              {circuit.name} • {circuit.laps} Laps
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-white"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="px-6 py-4 bg-zinc-950/50 flex items-center justify-center gap-8 border-b border-zinc-800">
          {STEPS.map((s) => (
            <div key={s.id} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                step >= s.id ? "bg-emerald-500 text-black" : "bg-zinc-800 text-zinc-500"
              }`}>
                {step > s.id ? <CheckCircle2 className="w-5 h-5" /> : s.id}
              </div>
              <span className={`text-sm font-medium ${step >= s.id ? "text-white" : "text-zinc-500"}`}>
                {s.label}
              </span>
              {s.id < 3 && <div className="w-12 h-px bg-zinc-800" />}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {drivers.slice(0, 10).map((driver) => (
                    <button
                      key={driver.id}
                      onClick={() => setSelectedDriver(driver)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        selectedDriver?.id === driver.id 
                          ? "bg-emerald-500/10 border-emerald-500/50 ring-1 ring-emerald-500" 
                          : "bg-zinc-800/50 border-zinc-700 hover:border-zinc-500"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-zinc-700 overflow-hidden border-2 border-zinc-600">
                          <img 
                            src={`https://media.formula1.com/content/dam/fom-website/drivers/${driver.id?.[0]?.toUpperCase() || "X"}${driver.id?.slice(1) || ""}%20${driver.id?.toUpperCase() || "X"}01.png.transform/2col-retina/image.png`} 
                            alt={driver.name}
                            className="w-full h-full object-cover"
                            onError={(e) => (e.currentTarget.src = "https://picsum.photos/seed/driver/100/100")}
                          />
                        </div>
                        <div>
                          <h3 className="font-bold text-white">{driver.name}</h3>
                          <p className="text-xs text-zinc-400">{driver.team} • Start: P{driver.grid || "10"}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="bg-zinc-800/30 rounded-2xl p-6 border border-zinc-800">
                  <h4 className="text-sm font-bold text-zinc-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    Circuit DNA
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-500">Tyre Wear</p>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <div key={i} className={`h-1.5 flex-1 rounded-full ${i < (circuit.dnaStats?.tyreWear || 5) / 2 ? "bg-red-500" : "bg-zinc-700"}`} />
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-500">Overtaking</p>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <div key={i} className={`h-1.5 flex-1 rounded-full ${i < (circuit.dnaStats?.overtakingDifficulty || 5) / 2 ? "bg-emerald-500" : "bg-zinc-700"}`} />
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-500">Pit Loss</p>
                      <p className="text-sm font-bold text-white">{circuit.strategyProfile?.pitTimeLoss || 22}s</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-500">SC Probability</p>
                      <p className="text-sm font-bold text-white">{circuit.strategyProfile?.safetyCarProbability || 50}%</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                {/* Visual Timeline */}
                <div className="space-y-4">
                  <div className="flex justify-between text-xs text-zinc-500 font-mono">
                    <span>LAP 1</span>
                    <span>LAP {Math.round(totalLaps / 2)}</span>
                    <span>LAP {totalLaps}</span>
                  </div>
                  <div className="relative h-12 bg-zinc-800 rounded-xl overflow-hidden flex border border-zinc-700">
                    {stints.map((stint, i) => (
                      <div 
                        key={i}
                        style={{ 
                          width: `${(stint.length / totalLaps) * 100}%`,
                          backgroundColor: getCompoundColor(stint.compound)
                        }}
                        className="h-full flex items-center justify-center relative group"
                      >
                        <span className="text-black font-black text-xs drop-shadow-sm">
                          {COMPOUNDS[stint.compound]?.symbol}
                        </span>
                        {/* Pit Stop Marker */}
                        {i > 0 && (
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-white/50 z-10" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stint Editor */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-bold text-white">Strategy Breakdown</h4>
                    <button 
                      onClick={handleAddPitStop}
                      disabled={pitStops.length >= 3}
                      className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-black rounded-xl font-bold text-sm hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Add Pit Stop
                    </button>
                  </div>

                  <div className="space-y-4">
                    {/* Start Stint */}
                    <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-700 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-zinc-700 flex items-center justify-center font-bold text-zinc-400">
                          1
                        </div>
                        <div>
                          <p className="text-xs text-zinc-500 uppercase font-bold">Start Compound</p>
                          <div className="flex gap-2 mt-1">
                            {["soft", "medium", "hard"].map(c => (
                              <button
                                key={c}
                                onClick={() => setStartCompound(c)}
                                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                                  startCompound === c 
                                    ? "bg-white text-black" 
                                    : "bg-zinc-700 text-zinc-400 hover:bg-zinc-600"
                                }`}
                                style={startCompound === c ? { backgroundColor: getCompoundColor(c) } : {}}
                              >
                                {COMPOUNDS[c]?.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-zinc-500">Laps</p>
                        <p className="text-lg font-bold text-white">1 - {pitStops.length > 0 ? pitStops[0].lap - 1 : totalLaps}</p>
                      </div>
                    </div>

                    {/* Pit Stops */}
                    {pitStops.map((stop, index) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={index} 
                        className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-700 flex items-center justify-between"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-zinc-700 flex items-center justify-center font-bold text-zinc-400">
                            {index + 2}
                          </div>
                          <div className="space-y-3">
                            <div>
                              <p className="text-xs text-zinc-500 uppercase font-bold">Pit Lap</p>
                              <input 
                                type="range"
                                min={index > 0 ? pitStops[index-1].lap + 5 : 5}
                                max={totalLaps - 5}
                                value={stop.lap}
                                onChange={(e) => handleUpdatePitStop(index, { lap: parseInt(e.target.value) })}
                                className="w-48 h-1.5 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                              />
                              <span className="ml-3 text-sm font-bold text-white">{stop.lap}</span>
                            </div>
                            <div>
                              <p className="text-xs text-zinc-500 uppercase font-bold">New Compound</p>
                              <div className="flex gap-2 mt-1">
                                {["soft", "medium", "hard"].map(c => (
                                  <button
                                    key={c}
                                    onClick={() => handleUpdatePitStop(index, { compound: c })}
                                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                                      stop.compound === c 
                                        ? "bg-white text-black" 
                                        : "bg-zinc-700 text-zinc-400 hover:bg-zinc-600"
                                    }`}
                                    style={stop.compound === c ? { backgroundColor: getCompoundColor(c) } : {}}
                                  >
                                    {COMPOUNDS[c]?.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleRemovePitStop(index)}
                          className="p-2 hover:bg-red-500/20 rounded-xl text-zinc-500 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Strategy Guidance */}
                <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl flex gap-4">
                  <Info className="w-6 h-6 text-amber-500 shrink-0" />
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-amber-500">Strategy Guidance</p>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {pitStops.length === 0 ? "A one-stop is risky here. You might hit the 'tyre cliff' in the final laps." : 
                       pitStops.length === 1 ? "Standard strategy. Ensure your second stint isn't too long for the chosen compound." :
                       "Aggressive two-stop. You'll need to overtake cars on older tyres to make this work."}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && simulationResult && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8 text-center py-8"
              >
                <div className="relative inline-block">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12 }}
                    className="w-48 h-48 rounded-full bg-zinc-800 border-8 border-emerald-500 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(16,185,129,0.2)]"
                  >
                    <span className="text-zinc-400 text-sm font-bold uppercase">Estimated Finish</span>
                    <span className="text-7xl font-black text-white">P{simulationResult.estimatedPosition}</span>
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-zinc-900 border border-zinc-700 px-4 py-1 rounded-full text-xs font-bold text-zinc-400 whitespace-nowrap"
                  >
                    {simulationResult.estimatedPosition < (parseInt(selectedDriver?.grid || "10")) ? "Gained positions!" : "Held position"}
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                  <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-800">
                    <History className="w-5 h-5 text-zinc-400 mx-auto mb-2" />
                    <p className="text-xs text-zinc-500 uppercase font-bold">Pit Stops</p>
                    <p className="text-xl font-bold text-white">{simulationResult.pitStops}</p>
                  </div>
                  <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-800">
                    <Zap className="w-5 h-5 text-zinc-400 mx-auto mb-2" />
                    <p className="text-xs text-zinc-500 uppercase font-bold">Tyre Health</p>
                    <p className="text-xl font-bold text-white">{Math.round((1 - simulationResult.estimatedDegLoss) * 100)}%</p>
                  </div>
                  <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-800">
                    <TrendingUp className="w-5 h-5 text-zinc-400 mx-auto mb-2" />
                    <p className="text-xs text-zinc-500 uppercase font-bold">Pace Delta</p>
                    <p className="text-xl font-bold text-white">-{Math.abs(Math.round(simulationResult.totalTime % 60))}s</p>
                  </div>
                </div>

                <div className="bg-zinc-800/30 rounded-2xl p-6 border border-zinc-800 text-left space-y-4">
                  <h4 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                    <Play className="w-4 h-4 text-emerald-500" />
                    Strategic Insight
                  </h4>
                  <p className="text-zinc-300 leading-relaxed italic">
                    "By starting on the {COMPOUNDS[startCompound]?.label}s and pitting on lap {pitStops[0]?.lap || 'N/A'}, you've optimized your track position. The final stint on {COMPOUNDS[pitStops[pitStops.length-1]?.compound || startCompound]?.label}s provides enough pace to defend against the undercut."
                  </p>
                  <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Results are illustrative based on current data models.</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-bold text-emerald-500">+250 XP</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-zinc-800 bg-zinc-950/50 flex items-center justify-between">
          <button
            onClick={() => step > 1 ? setStep(step - 1) : onClose()}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
            {step === 1 ? "Cancel" : "Back"}
          </button>

          {step < 3 ? (
            <button
              onClick={() => {
                if (step === 1 && !selectedDriver) return;
                if (step === 2) {
                  runSimulation();
                } else {
                  setStep(step + 1);
                }
              }}
              disabled={step === 1 && !selectedDriver}
              className="flex items-center gap-2 px-8 py-3 bg-emerald-500 text-black rounded-2xl font-bold hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-500/20"
            >
              {isSimulating ? (
                <>
                  <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Simulating...
                </>
              ) : (
                <>
                  {step === 2 ? "Run Simulation" : "Next Step"}
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          ) : (
            <button
              onClick={() => {
                if (simulationResult && selectedDriver) {
                  onComplete(simulationResult, selectedDriver);
                }
                onClose();
              }}
              className="flex items-center gap-2 px-8 py-3 bg-emerald-500 text-black rounded-2xl font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20"
            >
              Complete Simulation
              <Trophy className="w-5 h-5" />
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
