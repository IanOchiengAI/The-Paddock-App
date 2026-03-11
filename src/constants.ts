import { PredictionQuestion, GlossaryTerm, PowerUnitStats } from "./types";

export const PREDICTION_QUESTIONS: PredictionQuestion[] = [
  {
    id: "q1",
    category: "QUALIFYING",
    question: "Who takes pole position?",
    options: ["Max Verstappen", "Lewis Hamilton", "Charles Leclerc", "Lando Norris"],
    correctAnswer: "Charles Leclerc"
  },
  {
    id: "q2",
    category: "RACE",
    question: "Who wins the Monaco Grand Prix?",
    options: ["Max Verstappen", "Charles Leclerc", "Lando Norris", "Oscar Piastri"],
    correctAnswer: "Max Verstappen"
  },
  {
    id: "q3",
    category: "INCIDENTS",
    question: "Will there be a Safety Car?",
    options: ["Yes", "No"],
    correctAnswer: "Yes"
  },
  {
    id: "q4",
    category: "SPEED",
    question: "Who sets the fastest lap?",
    options: ["Max Verstappen", "Lando Norris", "Lewis Hamilton", "Sergio Perez"],
    correctAnswer: "Lando Norris"
  },
  {
    id: "q5",
    category: "RETIREMENTS",
    question: "Which driver will DNF?",
    options: ["Fernando Alonso", "Logan Sargeant", "Kevin Magnussen", "None"],
    correctAnswer: "Fernando Alonso"
  },
  {
    id: "q6",
    category: "ENERGY",
    question: "Which driver uses Overtake Mode most in first 10 laps?",
    options: ["Max Verstappen", "Lando Norris", "Charles Leclerc", "Lewis Hamilton"],
    correctAnswer: "Lando Norris",
    isBonus: true
  },
  {
    id: "q7",
    category: "PENALTY",
    question: "Will any driver take a grid penalty this weekend?",
    options: ["Yes", "No"],
    correctAnswer: "No"
  },
  {
    id: "q_weather",
    category: "WEATHER",
    question: "What will race day conditions be like?",
    options: ["Dry", "Mixed/Showers", "Full Wet"],
    correctAnswer: "Dry", // Default, will be updated by auto-scoring
    isBonus: true
  }
];

export const GLOSSARY: Record<string, GlossaryTerm> = {
  "Boost": {
    term: "Boost",
    definition: "A high-power deployment mode from the hybrid system providing an additional 350kW of power. It is primarily used for overtaking or defending positions on long straights. Drivers must manage their energy store carefully to ensure they have boost available when needed most.",
    icon: "Zap"
  },
  "Overtake Mode": {
    term: "Overtake Mode",
    definition: "A specific energy deployment strategy that maximizes electrical output for a short duration. It bypasses standard efficiency maps to provide peak torque and top speed. Overuse can lead to 'derating' where the car loses significant power at the end of straights.",
    icon: "ArrowUpCircle"
  },
  "Straight Mode": {
    term: "Straight Mode",
    definition: "An aerodynamic configuration where active aero elements minimize drag for maximum top speed. The front and rear wings adjust to their lowest drag settings automatically. This mode is essential for competitive speeds on high-speed sectors of the track.",
    icon: "MoveRight"
  },
  "Corner Mode": {
    term: "Corner Mode",
    definition: "The high-downforce setting for active aerodynamics, providing maximum grip through turns. The wings adjust to a steeper angle to push the car into the track surface. It transitions seamlessly from Straight Mode as the driver approaches a braking zone.",
    icon: "RotateCcw"
  },
  "Recharge": {
    term: "Recharge",
    definition: "A phase where the MGU-K harvests kinetic energy under braking to replenish the battery. Drivers may occasionally run in a 'harvest' map during the race to recover energy for a later attack. Efficient recharging is key to maintaining a consistent pace over a full race distance.",
    icon: "BatteryCharging"
  },
  "Active Aero": {
    term: "Active Aero",
    definition: "A system of movable wing elements that adjust in real-time to balance drag and downforce. It replaces the traditional DRS with a more complex, multi-state system for all cars. This technology ensures cars are optimized for every meter of the circuit.",
    icon: "Wind"
  }
};

export const PU_STATS: PowerUnitStats[] = [
  { manufacturer: "Ferrari", avgQualyGap: "+0.042s", reliability: 90, dnfCount: 1 },
  { manufacturer: "Mercedes", avgQualyGap: "+0.115s", reliability: 80, dnfCount: 2 },
  { manufacturer: "Honda", avgQualyGap: "+0.000s", reliability: 90, dnfCount: 1 },
  { manufacturer: "Red Bull/Ford", avgQualyGap: "+0.085s", reliability: 70, dnfCount: 3 },
  { manufacturer: "Audi", avgQualyGap: "+0.245s", reliability: 60, dnfCount: 4 },
  { manufacturer: "Renault", avgQualyGap: "+0.412s", reliability: 50, dnfCount: 5 },
];

export const F1_TEAMS = [
  { id: "redbull", name: "Red Bull Racing", color: "#3671C6", text: "text-[#3671C6]", bg: "bg-[#3671C6]" },
  { id: "mercedes", name: "Mercedes-AMG", color: "#27F4D2", text: "text-[#27F4D2]", bg: "bg-[#27F4D2]" },
  { id: "ferrari", name: "Scuderia Ferrari", color: "#E8002D", text: "text-[#E8002D]", bg: "bg-[#E8002D]" },
  { id: "mclaren", name: "McLaren", color: "#FF8000", text: "text-[#FF8000]", bg: "bg-[#FF8000]" },
  { id: "astonmartin", name: "Aston Martin", color: "#358C75", text: "text-[#358C75]", bg: "bg-[#358C75]" },
  { id: "alpine", name: "Alpine", color: "#FF87BC", text: "text-[#FF87BC]", bg: "bg-[#FF87BC]" },
  { id: "williams", name: "Williams", color: "#64C4FF", text: "text-[#64C4FF]", bg: "bg-[#64C4FF]" },
  { id: "haas", name: "Haas", color: "#B6BABD", text: "text-[#B6BABD]", bg: "bg-[#B6BABD]" },
  { id: "audi", name: "Audi", color: "#A0A0A0", text: "text-[#A0A0A0]", bg: "bg-[#A0A0A0]" },
  { id: "cadillac", name: "Cadillac", color: "#FFFFFF", text: "text-[#FFFFFF]", bg: "bg-[#FFFFFF]" },
  { id: "rb", name: "RB", color: "#6692FF", text: "text-[#6692FF]", bg: "bg-[#6692FF]" },
];

export const TEAM_TEMPLATES: Record<string, string> = {
  ferrari: "https://placehold.co/400x600/E8002D/white?text=Ferrari+Suit",
  mclaren: "https://placehold.co/400x600/FF8700/black?text=McLaren+Suit",
  redbull: "https://placehold.co/400x600/0600EF/white?text=Red+Bull+Suit",
  mercedes: "https://placehold.co/400x600/00D2BE/black?text=Mercedes+Suit",
  astonmartin: "https://placehold.co/400x600/006F62/white?text=Aston+Martin+Suit",
  alpine: "https://placehold.co/400x600/0090FF/white?text=Alpine+Suit",
  williams: "https://placehold.co/400x600/005AFF/white?text=Williams+Suit",
  haas: "https://placehold.co/400x600/FFFFFF/black?text=Haas+Suit",
  audi: "https://placehold.co/400x600/000000/white?text=Audi+Suit",
  cadillac: "https://placehold.co/400x600/FFD700/black?text=Cadillac+Suit"
};

export const DRIVER_STANDINGS = [
  { pos: 1, drv: "VER", team: "Red Bull", color: "#3671C6", gap: "LAP 42", tire: "M", status: "active" },
  { pos: 2, drv: "NOR", team: "McLaren", color: "#FF8700", gap: "+1.245s", tire: "M", status: "active" },
  { pos: 3, drv: "LEC", team: "Ferrari", color: "#E8002D", gap: "+4.892s", tire: "H", status: "active" },
  { pos: 4, drv: "HAM", team: "Mercedes", color: "#27F4D2", gap: "+5.102s", tire: "S", status: "active" },
  { pos: 5, drv: "PIA", team: "McLaren", color: "#FF8700", gap: "PIT STOP", tire: "S", status: "active" },
  { pos: 6, drv: "RUS", team: "Mercedes", color: "#27F4D2", gap: "+15.391s", tire: "H", status: "active" },
  { pos: 20, drv: "STR", team: "Aston Martin", color: "#229971", gap: "OUT", tire: "-", status: "retired" }
];

export const MOCK_LEADERBOARD = [
  { username: "MaxV_33", points: 12450, rank: 1 },
  { username: "Lewis_44", points: 11920, rank: 2 },
  { username: "Lando_4", points: 11280, rank: 3 },
  { username: "Leclerc_16", points: 10840, rank: 4 },
  { username: "George_63", points: 10510, rank: 5 },
  { username: "Chili_55", points: 9980, rank: 6 },
  { username: "Oscar_81", points: 9420, rank: 7 },
  { username: "MagicAlonso", points: 9110, rank: 8 },
  { username: "Hulk_27", points: 8850, rank: 9 },
  { username: "Albono", points: 8620, rank: 10 }
];

export const DAILY_TRIVIA = {
  question: "Which driver holds the record for the most wins at the Monaco Grand Prix?",
  options: ["Michael Schumacher", "Ayrton Senna", "Graham Hill", "Alain Prost"],
  correctAnswer: "Ayrton Senna",
  xp: 5
};

export const F1_HISTORY_FACT = {
  title: "Senna's Masterclass",
  date: "May 1984",
  fact: "Ayrton Senna announced himself to the world in a rain-soaked Monaco GP, climbing from 13th to 2nd in a Toleman before the race was controversially stopped."
};

export const DRIVER_FORM_GUIDE = [
  { driver: "Verstappen", team: "Red Bull", results: ["P1", "P1", "P2"] },
  { driver: "Norris", team: "McLaren", results: ["P2", "P3", "P1"] },
  { driver: "Leclerc", team: "Ferrari", results: ["P3", "P2", "P4"] },
  { driver: "Hamilton", team: "Mercedes", results: ["P5", "P4", "P6"] },
  { driver: "Piastri", team: "McLaren", results: ["P4", "P6", "P3"] },
  { driver: "Russell", team: "Mercedes", results: ["P6", "P5", "P5"] },
];
