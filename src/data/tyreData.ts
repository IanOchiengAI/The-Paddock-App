export interface TyreCompound {
  id: string;
  label: string;
  colour: string;
  symbol: string;
  lapTimeDelta: number;
  degradationPerLap: number;
  maxOptimalLaps: number;
  cliffLap: number;
  warmupLaps: number;
  description: string;
}

export const COMPOUNDS: Record<string, TyreCompound> = {
  soft: {
    id: "soft",
    label: "Soft",
    colour: "#FF1801",
    symbol: "S",
    lapTimeDelta: 0,
    degradationPerLap: 0.08,
    maxOptimalLaps: 20,
    cliffLap: 25,
    warmupLaps: 1,
    description: "Fastest but shortest-lived. Burns out quickly on high-deg circuits. Best for qualifying and short stints."
  },
  medium: {
    id: "medium",
    label: "Medium",
    colour: "#FFF200",
    symbol: "M",
    lapTimeDelta: 0.4,
    degradationPerLap: 0.05,
    maxOptimalLaps: 30,
    cliffLap: 38,
    warmupLaps: 2,
    description: "The workhorse compound. Balances pace and durability. Most strategies include at least one medium stint."
  },
  hard: {
    id: "hard",
    label: "Hard",
    colour: "#FFFFFF",
    symbol: "H",
    lapTimeDelta: 0.8,
    degradationPerLap: 0.03,
    maxOptimalLaps: 45,
    cliffLap: 55,
    warmupLaps: 3,
    description: "Slowest but most durable. Essential for long stints and one-stop strategies. Needs laps to come alive."
  },
  intermediate: {
    id: "intermediate",
    label: "Inter",
    colour: "#39B54A",
    symbol: "I",
    lapTimeDelta: 5.0,
    degradationPerLap: 0.04,
    maxOptimalLaps: 25,
    cliffLap: 35,
    warmupLaps: 1,
    description: "For mixed conditions. Gamble of the race — too early wastes pace, too late loses massive time."
  },
  wet: {
    id: "wet",
    label: "Wet",
    colour: "#0067FF",
    symbol: "W",
    lapTimeDelta: 12.0,
    degradationPerLap: 0.06,
    maxOptimalLaps: 20,
    cliffLap: 25,
    warmupLaps: 1,
    description: "Full wets for heavy rain only. Switching too early or too late in changing conditions can win or lose a race."
  }
};
