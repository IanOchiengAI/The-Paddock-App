import { COMPOUNDS, TyreCompound } from "../data/tyreData";
import { Circuit } from "../types";

export interface PitStop {
  lap: number;
  compound: string;
}

export interface SimulationParams {
  driverStartPosition: number;
  totalLaps: number;
  pitStops: PitStop[];
  startCompound: string;
  circuit: Circuit;
  fieldStrength: number;
  safetyCarLap?: number | null;
}

export interface SimulationResult {
  estimatedPosition: number;
  totalTime: number;
  pitStops: number;
  tyresUsed: string[];
  estimatedDegLoss: number;
}

export function simulateStrategy({
  driverStartPosition,
  totalLaps,
  pitStops,
  startCompound,
  circuit,
  fieldStrength,
  safetyCarLap
}: SimulationParams): SimulationResult {
  let currentPosition = driverStartPosition;
  let totalTime = 0;
  let currentCompound = startCompound;
  let lapsOnCurrentTyre = 0;
  let pitStopIndex = 0;

  const strategyProfile = circuit.strategyProfile || {
    pitTimeLoss: 22,
    tyreWearMultiplier: 1.0,
    safetyCarProbability: 50,
    overtakingDifficulty: 5,
    recommendedStops: 1,
    viableStrategies: []
  };

  for (let lap = 1; lap <= totalLaps; lap++) {
    // BASE LAP TIME (adjusted for compound)
    const compound = COMPOUNDS[currentCompound] || COMPOUNDS.medium;
    let lapTime = 90.0 + compound.lapTimeDelta;

    // DEGRADATION MODEL
    const deg = Math.min(
      lapsOnCurrentTyre * compound.degradationPerLap * strategyProfile.tyreWearMultiplier,
      // Accelerate deg after cliff lap
      lapsOnCurrentTyre > compound.cliffLap
        ? (lapsOnCurrentTyre - compound.cliffLap) * compound.degradationPerLap * 3
        : 0
    );
    lapTime += deg;

    // TRAFFIC EFFECT
    // Cars stuck in traffic lose time
    if (currentPosition > 5) {
      lapTime += (currentPosition - 5) * 0.1;
    }

    // SAFETY CAR EFFECT
    if (safetyCarLap && lap >= safetyCarLap && lap <= safetyCarLap + 4) {
      lapTime = 120.0; // Safety car delta lap
      // Opportunity: pit under SC costs less (handled in pit stop logic below if user pits)
    }

    totalTime += lapTime;
    lapsOnCurrentTyre++;

    // CHECK FOR PIT STOP THIS LAP
    const nextStop = pitStops[pitStopIndex];
    if (nextStop && nextStop.lap === lap) {
      let pitLoss = strategyProfile.pitTimeLoss;
      
      // Pit under Safety Car is faster (roughly 1/2 time loss)
      if (safetyCarLap && lap >= safetyCarLap && lap <= safetyCarLap + 4) {
        pitLoss *= 0.6;
      }
      
      totalTime += pitLoss;
      currentCompound = nextStop.compound;
      lapsOnCurrentTyre = 0;
      pitStopIndex++;

      // Position loss from pit stop
      // Rough model: lose ~3 positions per stop (recovered based on pace diff)
      currentPosition = Math.min(20, currentPosition + 3);
    }
  }

  // FINAL POSITION ESTIMATE
  // Adjust based on relative field strength and total time vs estimated field pace
  const estimatedPosition = Math.max(1, Math.min(20,
    Math.round(currentPosition * (1 - (fieldStrength - 5) / 20))
  ));

  return {
    estimatedPosition,
    totalTime,
    pitStops: pitStops.length,
    tyresUsed: [startCompound, ...pitStops.map(p => p.compound)],
    estimatedDegLoss: lapsOnCurrentTyre * (COMPOUNDS[currentCompound]?.degradationPerLap || 0.05) * strategyProfile.tyreWearMultiplier
  };
}
