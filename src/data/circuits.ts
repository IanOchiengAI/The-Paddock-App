import { Circuit } from "../types";

export const CIRCUITS: Circuit[] = [
  {
    id: "bahrain",
    name: "Bahrain Grand Prix",
    country: "Bahrain",
    flag: "🇧🇭",
    round: 1,
    circuitLength: 5.412,
    laps: 57,
    raceDistance: 308.238,
    lapRecord: "1:31.447",
    lapRecordHolder: "Pedro de la Rosa",
    lapRecordYear: 2005,
    dnaStats: {
      topSpeed: 325,
      slowCorners: 4,
      mediumCorners: 5,
      fastCorners: 6,
      drsZones: 3,
      overtakingDifficulty: 4,
      tyreWear: 8,
      weatherWildcard: 2,
      safetyCar5YearAvg: 40,
      avgPitStops: 2.1
    },
    theOneStatThatDefinesThisCircuit: "Highest track surface roughness on the calendar. Tyre management is everything.",
    strategyInsight: "A classic two-stop race. The abrasive asphalt punishes the rear tyres, making traction out of slow corners the key to a good lap time.",
    historicWeather: { dry: 95, mixed: 4, wet: 1 },
    last5Results: [
      { year: 2025, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2024, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2022, winner: "Leclerc", team: "Ferrari", startPos: 1 },
      { year: 2021, winner: "Hamilton", team: "Mercedes", startPos: 2 }
    ],
    fastFact: "The Bahrain International Circuit was the first F1 track built in the Middle East, constructed in just 16 months.",
    historicWeatherNote: "Bahrain is famous for its desert heat, but the race is held at night to keep temperatures manageable for the cars and fans.",
    coordinates: { lat: 26.0325, lon: 50.5106 },
    svgPath: "M 50 10 L 90 30 L 80 80 L 20 90 L 10 40 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 2,
      viableStrategies: [
        { id: "s_m_m", label: "2-stop: Soft → Medium → Medium", compounds: ["soft", "medium", "medium"], pitWindows: [{ lap: 15, driver: null }, { lap: 38, driver: null }], notes: "Aggressive start, then managing the workhorse tyres." },
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 24, driver: null }], notes: "Risky one-stop. Requires extreme tyre saving." }
      ],
      pitTimeLoss: 23,
      safetyCarProbability: 40,
      overtakingDifficulty: 4,
      tyreWearMultiplier: 1.4
    }
  },
  {
    id: "saudi",
    name: "Saudi Arabian Grand Prix",
    country: "Saudi Arabia",
    flag: "🇸🇦",
    round: 2,
    circuitLength: 6.174,
    laps: 50,
    raceDistance: 308.450,
    lapRecord: "1:30.734",
    lapRecordHolder: "Lewis Hamilton",
    lapRecordYear: 2021,
    dnaStats: {
      topSpeed: 335,
      slowCorners: 2,
      mediumCorners: 10,
      fastCorners: 15,
      drsZones: 3,
      overtakingDifficulty: 6,
      tyreWear: 4,
      weatherWildcard: 1,
      safetyCar5YearAvg: 100,
      avgPitStops: 1.1
    },
    theOneStatThatDefinesThisCircuit: "The world's fastest street circuit. Average speeds exceed 250km/h.",
    strategyInsight: "High risk of Safety Cars makes strategy reactive. A one-stop is preferred, but the walls are close and unforgiving.",
    historicWeather: { dry: 99, mixed: 1, wet: 0 },
    last5Results: [
      { year: 2025, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2024, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2023, winner: "Perez", team: "Red Bull", startPos: 1 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 4 },
      { year: 2021, winner: "Hamilton", team: "Mercedes", startPos: 1 }
    ],
    fastFact: "Jeddah Corniche Circuit has 27 corners, the most of any track on the current F1 calendar.",
    historicWeatherNote: "Jeddah is consistently dry and hot, with the Red Sea breeze occasionally affecting the cars' aerodynamic balance.",
    coordinates: { lat: 21.6319, lon: 39.1044 },
    svgPath: "M 30 10 L 70 10 L 80 50 L 50 90 L 20 50 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 18, driver: null }], notes: "Standard Jeddah strategy. Safety car often dictates the window." },
        { id: "s_h", label: "1-stop: Soft → Hard", compounds: ["soft", "hard"], pitWindows: [{ lap: 12, driver: null }], notes: "Aggressive early gain, then long defensive stint." }
      ],
      pitTimeLoss: 20,
      safetyCarProbability: 100,
      overtakingDifficulty: 6,
      tyreWearMultiplier: 0.8
    }
  },
  {
    id: "australia",
    name: "Australian Grand Prix",
    country: "Australia",
    flag: "🇦🇺",
    round: 3,
    circuitLength: 5.278,
    laps: 58,
    raceDistance: 306.124,
    lapRecord: "1:19.813",
    lapRecordHolder: "Charles Leclerc",
    lapRecordYear: 2024,
    dnaStats: {
      topSpeed: 320,
      slowCorners: 3,
      mediumCorners: 6,
      fastCorners: 5,
      drsZones: 4,
      overtakingDifficulty: 7,
      tyreWear: 5,
      weatherWildcard: 4,
      safetyCar5YearAvg: 60,
      avgPitStops: 1.2
    },
    theOneStatThatDefinesThisCircuit: "4 DRS zones — the most on the calendar to aid overtaking on this semi-street track.",
    strategyInsight: "The track evolves significantly over the weekend as more rubber is laid down. Grainy tyres can be an issue in the early stages.",
    historicWeather: { dry: 75, mixed: 20, wet: 5 },
    last5Results: [
      { year: 2025, winner: "Sainz", team: "Ferrari", startPos: 2 },
      { year: 2024, winner: "Sainz", team: "Ferrari", startPos: 2 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2022, winner: "Leclerc", team: "Ferrari", startPos: 1 },
      { year: 2019, winner: "Bottas", team: "Mercedes", startPos: 2 }
    ],
    fastFact: "Albert Park is a temporary circuit, using sections of road that are open to the public for the rest of the year.",
    historicWeatherNote: "Melbourne's autumn weather can be unpredictable, with sudden showers often disrupting practice sessions.",
    coordinates: { lat: -37.8497, lon: 144.968 },
    svgPath: "M 20 20 L 80 20 L 90 80 L 10 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 22, driver: null }], notes: "Most common. Track position is key at Albert Park." },
        { id: "s_m", label: "1-stop: Soft → Medium", compounds: ["soft", "medium"], pitWindows: [{ lap: 16, driver: null }], notes: "Aggressive. Needs a safety car to make the medium last." }
      ],
      pitTimeLoss: 20,
      safetyCarProbability: 60,
      overtakingDifficulty: 7,
      tyreWearMultiplier: 1.0
    }
  },
  {
    id: "japan",
    name: "Japanese Grand Prix",
    country: "Japan",
    flag: "🇯🇵",
    round: 4,
    circuitLength: 5.807,
    laps: 53,
    raceDistance: 307.471,
    lapRecord: "1:30.983",
    lapRecordHolder: "Lewis Hamilton",
    lapRecordYear: 2019,
    dnaStats: {
      topSpeed: 315,
      slowCorners: 2,
      mediumCorners: 7,
      fastCorners: 9,
      drsZones: 1,
      overtakingDifficulty: 8,
      tyreWear: 9,
      weatherWildcard: 7,
      safetyCar5YearAvg: 40,
      avgPitStops: 2.2
    },
    theOneStatThatDefinesThisCircuit: "The only 'Figure-8' track in F1. High lateral loads test both driver and machine.",
    strategyInsight: "Tyre degradation is extremely high due to the high-speed corners like 130R and the Esses. A two-stop is the standard approach.",
    historicWeather: { dry: 60, mixed: 25, wet: 15 },
    last5Results: [
      { year: 2025, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2024, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2019, winner: "Bottas", team: "Mercedes", startPos: 3 }
    ],
    fastFact: "Suzuka was originally designed as a Honda test track in 1962 by Dutchman John Hugenholtz.",
    historicWeatherNote: "Suzuka is prone to heavy rain and even typhoons, which have famously affected multiple title-deciding races.",
    coordinates: { lat: 34.8431, lon: 136.5407 },
    svgPath: "M 40 10 C 60 10, 90 30, 90 50 C 90 70, 60 90, 40 90 C 20 90, 10 70, 10 50 C 10 30, 20 10, 40 10 M 10 50 L 90 50", // Figure 8
    strategyProfile: {
      recommendedStops: 2,
      viableStrategies: [
        { id: "s_m_m", label: "2-stop: Soft → Medium → Medium", compounds: ["soft", "medium", "medium"], pitWindows: [{ lap: 14, driver: null }, { lap: 36, driver: null }], notes: "High deg at Suzuka makes 2 stops mandatory for pace." },
        { id: "m_h_m", label: "2-stop: Medium → Hard → Medium", compounds: ["medium", "hard", "medium"], pitWindows: [{ lap: 18, driver: null }, { lap: 40, driver: null }], notes: "More robust against high track temperatures." }
      ],
      pitTimeLoss: 21,
      safetyCarProbability: 40,
      overtakingDifficulty: 8,
      tyreWearMultiplier: 1.5
    }
  },
  {
    id: "china",
    name: "Chinese Grand Prix",
    country: "China",
    flag: "🇨🇳",
    round: 5,
    circuitLength: 5.451,
    laps: 56,
    raceDistance: 305.066,
    lapRecord: "1:32.238",
    lapRecordHolder: "Michael Schumacher",
    lapRecordYear: 2004,
    dnaStats: {
      topSpeed: 330,
      slowCorners: 5,
      mediumCorners: 6,
      fastCorners: 5,
      drsZones: 2,
      overtakingDifficulty: 5,
      tyreWear: 7,
      weatherWildcard: 5,
      safetyCar5YearAvg: 40,
      avgPitStops: 2.1
    },
    theOneStatThatDefinesThisCircuit: "Turn 1 is a unique 270-degree tightening corner that puts massive energy into the front-left tyre.",
    strategyInsight: "Front-limited circuit. Managing the front-left tyre through the long, spiraling corners is the difference between winning and falling back.",
    historicWeather: { dry: 70, mixed: 20, wet: 10 },
    last5Results: [
      { year: 2025, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2024, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2019, winner: "Hamilton", team: "Mercedes", startPos: 2 },
      { year: 2018, winner: "Ricciardo", team: "Red Bull", startPos: 6 },
      { year: 2017, winner: "Hamilton", team: "Mercedes", startPos: 1 }
    ],
    fastFact: "The track layout is inspired by the Chinese character 'shang' (上), meaning 'above' or 'high'.",
    historicWeatherNote: "Shanghai often sees cool, overcast conditions with a high probability of light drizzle during the race weekend.",
    coordinates: { lat: 31.3389, lon: 121.22 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 2,
      viableStrategies: [
        { id: "s_m_m", label: "2-stop: Soft → Medium → Medium", compounds: ["soft", "medium", "medium"], pitWindows: [{ lap: 16, driver: null }, { lap: 38, driver: null }], notes: "Standard Shanghai strategy. Front-left tyre management is key." },
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 26, driver: null }], notes: "Very difficult. Only for those who can nurse the front-left." }
      ],
      pitTimeLoss: 22,
      safetyCarProbability: 40,
      overtakingDifficulty: 5,
      tyreWearMultiplier: 1.2
    }
  },
  {
    id: "miami",
    name: "Miami Grand Prix",
    country: "USA",
    flag: "🇺🇸",
    round: 6,
    circuitLength: 5.412,
    laps: 57,
    raceDistance: 308.326,
    lapRecord: "1:29.708",
    lapRecordHolder: "Max Verstappen",
    lapRecordYear: 2023,
    dnaStats: {
      topSpeed: 340,
      slowCorners: 6,
      mediumCorners: 8,
      fastCorners: 5,
      drsZones: 3,
      overtakingDifficulty: 6,
      tyreWear: 5,
      weatherWildcard: 5,
      safetyCar5YearAvg: 60,
      avgPitStops: 1.2
    },
    theOneStatThatDefinesThisCircuit: "Track temperatures can exceed 55°C, making thermal degradation the primary challenge.",
    strategyInsight: "The tight chicane at Turns 14-15 is a bottleneck. Good traction out of the slow sections is vital for defending on the long straights.",
    historicWeather: { dry: 80, mixed: 15, wet: 5 },
    last5Results: [
      { year: 2025, winner: "Norris", team: "McLaren", startPos: 5 },
      { year: 2024, winner: "Norris", team: "McLaren", startPos: 5 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 9 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 3 }
    ],
    fastFact: "The circuit is built around the Hard Rock Stadium, home of the NFL's Miami Dolphins.",
    historicWeatherNote: "Miami's tropical climate means intense heat and humidity, with a constant risk of sudden afternoon thunderstorms.",
    coordinates: { lat: 25.9581, lon: -80.2389 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 24, driver: null }], notes: "Standard Miami strategy. Thermal deg is the main threat." },
        { id: "s_h", label: "1-stop: Soft → Hard", compounds: ["soft", "hard"], pitWindows: [{ lap: 16, driver: null }], notes: "Aggressive start to clear traffic, then long hard stint." }
      ],
      pitTimeLoss: 21,
      safetyCarProbability: 60,
      overtakingDifficulty: 6,
      tyreWearMultiplier: 1.1
    }
  },
  {
    id: "emilia",
    name: "Emilia Romagna Grand Prix",
    country: "Italy",
    flag: "🇮🇹",
    round: 7,
    circuitLength: 4.909,
    laps: 63,
    raceDistance: 309.049,
    lapRecord: "1:15.484",
    lapRecordHolder: "Lewis Hamilton",
    lapRecordYear: 2020,
    dnaStats: {
      topSpeed: 310,
      slowCorners: 4,
      mediumCorners: 10,
      fastCorners: 5,
      drsZones: 1,
      overtakingDifficulty: 9,
      tyreWear: 4,
      weatherWildcard: 6,
      safetyCar5YearAvg: 60,
      avgPitStops: 1.1
    },
    theOneStatThatDefinesThisCircuit: "Old-school 'green' track with gravel traps. Mistakes are punished immediately.",
    strategyInsight: "Overtaking is very difficult, so track position is king. Expect aggressive undercuts to gain positions during the pit window.",
    historicWeather: { dry: 65, mixed: 25, wet: 10 },
    last5Results: [
      { year: 2025, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2024, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2021, winner: "Verstappen", team: "Red Bull", startPos: 3 },
      { year: 2020, winner: "Hamilton", team: "Mercedes", startPos: 2 }
    ],
    fastFact: "Imola is one of the few circuits on the calendar that runs in a counter-clockwise direction.",
    historicWeatherNote: "Imola often features mixed conditions in the spring, with the 2021 and 2022 races both starting on a damp track.",
    coordinates: { lat: 44.3439, lon: 11.7167 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 26, driver: null }], notes: "Standard Imola. Track position is king." },
        { id: "s_m", label: "1-stop: Soft → Medium", compounds: ["soft", "medium"], pitWindows: [{ lap: 18, driver: null }], notes: "Aggressive undercut attempt." }
      ],
      pitTimeLoss: 22,
      safetyCarProbability: 60,
      overtakingDifficulty: 9,
      tyreWearMultiplier: 0.9
    }
  },
  {
    id: "monaco",
    name: "Monaco Grand Prix",
    country: "Monaco",
    flag: "🇲🇨",
    round: 8,
    circuitLength: 3.337,
    laps: 78,
    raceDistance: 260.286,
    lapRecord: "1:12.909",
    lapRecordHolder: "Verstappen",
    lapRecordYear: 2021,
    dnaStats: {
      topSpeed: 290,
      slowCorners: 6,
      mediumCorners: 8,
      fastCorners: 5,
      drsZones: 1,
      overtakingDifficulty: 10,
      tyreWear: 3,
      weatherWildcard: 6,
      safetyCar5YearAvg: 80,
      avgPitStops: 1.4
    },
    theOneStatThatDefinesThisCircuit: "0 on-track overtakes in 2024. Qualifying IS the race.",
    strategyInsight: "Starting position is everything here. Teams will qualify aggressively even at the cost of race setup. One-stop is almost always the only viable strategy.",
    historicWeather: { dry: 68, mixed: 22, wet: 10 },
    last5Results: [
      { year: 2025, winner: "Leclerc", team: "Ferrari", startPos: 1 },
      { year: 2024, winner: "Leclerc", team: "Ferrari", startPos: 1 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2022, winner: "Perez", team: "Red Bull", startPos: 3 },
      { year: 2021, winner: "Verstappen", team: "Red Bull", startPos: 2 }
    ],
    fastFact: "The Monaco circuit has barely changed since 1929. It is the only track where a Formula 1 car is wider than the ideal racing line.",
    historicWeatherNote: "Rain in Monaco creates chaos. The 1996 race saw only 3 cars finish in torrential conditions.",
    coordinates: { lat: 43.7347, lon: 7.4205 },
    svgPath: "M 10 40 L 30 10 L 70 10 L 90 40 L 80 80 L 20 80 Z", // Monaco shape
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "s_m", label: "1-stop: Soft → Medium", compounds: ["soft", "medium"], pitWindows: [{ lap: 28, driver: null }], notes: "Standard Monaco strategy. Track position is everything." },
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 35, driver: null }], notes: "Conservative. Protects against safety car lottery." }
      ],
      pitTimeLoss: 22,
      safetyCarProbability: 80,
      overtakingDifficulty: 10,
      tyreWearMultiplier: 0.7
    }
  },
  {
    id: "canada",
    name: "Canadian Grand Prix",
    country: "Canada",
    flag: "🇨🇦",
    round: 9,
    circuitLength: 4.361,
    laps: 70,
    raceDistance: 305.270,
    lapRecord: "1:13.078",
    lapRecordHolder: "Valtteri Bottas",
    lapRecordYear: 2019,
    dnaStats: {
      topSpeed: 330,
      slowCorners: 4,
      mediumCorners: 6,
      fastCorners: 4,
      drsZones: 3,
      overtakingDifficulty: 5,
      tyreWear: 6,
      weatherWildcard: 8,
      safetyCar5YearAvg: 80,
      avgPitStops: 1.8
    },
    theOneStatThatDefinesThisCircuit: "The 'Wall of Champions' at the final chicane has ended the races of multiple world champions.",
    strategyInsight: "Heavy braking zones put massive stress on the brakes. Fuel saving can also become a factor towards the end of the race.",
    historicWeather: { dry: 55, mixed: 30, wet: 15 },
    last5Results: [
      { year: 2025, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2024, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2019, winner: "Hamilton", team: "Mercedes", startPos: 2 }
    ],
    fastFact: "The circuit is located on Notre Dame Island, a man-made island in the middle of the St. Lawrence River.",
    historicWeatherNote: "Montreal is famous for its variable weather. The 2011 race was the longest in F1 history due to a massive rain delay.",
    coordinates: { lat: 45.5000, lon: -73.5228 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 28, driver: null }], notes: "Standard Canada. Safety car often changes the game." },
        { id: "s_m", label: "1-stop: Soft → Medium", compounds: ["soft", "medium"], pitWindows: [{ lap: 20, driver: null }], notes: "Aggressive. Good for recovering from a poor qualifying." }
      ],
      pitTimeLoss: 21,
      safetyCarProbability: 80,
      overtakingDifficulty: 5,
      tyreWearMultiplier: 1.1
    }
  },
  {
    id: "spain",
    name: "Spanish Grand Prix",
    country: "Spain",
    flag: "🇪🇸",
    round: 10,
    circuitLength: 4.657,
    laps: 66,
    raceDistance: 307.236,
    lapRecord: "1:16.330",
    lapRecordHolder: "Max Verstappen",
    lapRecordYear: 2023,
    dnaStats: {
      topSpeed: 320,
      slowCorners: 3,
      mediumCorners: 7,
      fastCorners: 6,
      drsZones: 2,
      overtakingDifficulty: 7,
      tyreWear: 8,
      weatherWildcard: 3,
      safetyCar5YearAvg: 20,
      avgPitStops: 2.3
    },
    theOneStatThatDefinesThisCircuit: "The ultimate benchmark. If a car is fast here, it's fast everywhere.",
    strategyInsight: "High tyre wear makes a three-stop strategy a possibility. The final sector is crucial for getting a good run onto the main straight for overtaking.",
    historicWeather: { dry: 85, mixed: 10, wet: 5 },
    last5Results: [
      { year: 2025, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2024, winner: "Verstappen", team: "Red Bull", startPos: 2 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 2 },
      { year: 2021, winner: "Hamilton", team: "Mercedes", startPos: 1 }
    ],
    fastFact: "The track was built as part of the 1992 Barcelona Olympics development program.",
    historicWeatherNote: "Barcelona is usually dry, but high track temperatures can lead to thermal degradation of the tyres.",
    coordinates: { lat: 41.57, lon: 2.2611 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 2,
      viableStrategies: [
        { id: "s_m_m", label: "2-stop: Soft → Medium → Medium", compounds: ["soft", "medium", "medium"], pitWindows: [{ lap: 15, driver: null }, { lap: 38, driver: null }], notes: "Standard Barcelona. High tyre wear makes 2 stops faster." },
        { id: "m_h_m", label: "2-stop: Medium → Hard → Medium", compounds: ["medium", "hard", "medium"], pitWindows: [{ lap: 22, driver: null }, { lap: 45, driver: null }], notes: "More robust against high track temperatures." }
      ],
      pitTimeLoss: 22,
      safetyCarProbability: 20,
      overtakingDifficulty: 7,
      tyreWearMultiplier: 1.4
    }
  },
  {
    id: "austria",
    name: "Austrian Grand Prix",
    country: "Austria",
    flag: "🇦🇹",
    round: 11,
    circuitLength: 4.318,
    laps: 71,
    raceDistance: 306.452,
    lapRecord: "1:05.619",
    lapRecordHolder: "Carlos Sainz",
    lapRecordYear: 2020,
    dnaStats: {
      topSpeed: 325,
      slowCorners: 3,
      mediumCorners: 3,
      fastCorners: 4,
      drsZones: 3,
      overtakingDifficulty: 4,
      tyreWear: 6,
      weatherWildcard: 7,
      safetyCar5YearAvg: 40,
      avgPitStops: 1.9
    },
    theOneStatThatDefinesThisCircuit: "Shortest lap time on the calendar. Qualifying gaps are often less than 0.05s.",
    strategyInsight: "Three heavy braking zones followed by long straights make this a power-sensitive track. Track limits are a major issue at Turns 9 and 10.",
    historicWeather: { dry: 60, mixed: 30, wet: 10 },
    last5Results: [
      { year: 2025, winner: "Russell", team: "Mercedes", startPos: 3 },
      { year: 2024, winner: "Russell", team: "Mercedes", startPos: 3 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2022, winner: "Leclerc", team: "Ferrari", startPos: 2 },
      { year: 2021, winner: "Verstappen", team: "Red Bull", startPos: 1 }
    ],
    fastFact: "The Red Bull Ring has the fewest corners of any track on the F1 calendar (only 10).",
    historicWeatherNote: "The Styrian mountains often cause sudden, localized rain showers that can catch teams off guard.",
    coordinates: { lat: 47.2197, lon: 14.7647 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 26, driver: null }], notes: "Standard Austria. Track position is key." },
        { id: "s_m_m", label: "2-stop: Soft → Medium → Medium", compounds: ["soft", "medium", "medium"], pitWindows: [{ lap: 18, driver: null }, { lap: 42, driver: null }], notes: "Aggressive. Good for recovering positions." }
      ],
      pitTimeLoss: 20,
      safetyCarProbability: 40,
      overtakingDifficulty: 4,
      tyreWearMultiplier: 1.1
    }
  },
  {
    id: "silverstone",
    name: "British Grand Prix",
    country: "UK",
    flag: "🇬🇧",
    round: 12,
    circuitLength: 5.891,
    laps: 52,
    raceDistance: 306.198,
    lapRecord: "1:27.097",
    lapRecordHolder: "Max Verstappen",
    lapRecordYear: 2020,
    dnaStats: {
      topSpeed: 330,
      slowCorners: 3,
      mediumCorners: 6,
      fastCorners: 9,
      drsZones: 2,
      overtakingDifficulty: 5,
      tyreWear: 8,
      weatherWildcard: 9,
      safetyCar5YearAvg: 80,
      avgPitStops: 1.2
    },
    theOneStatThatDefinesThisCircuit: "Maggotts, Becketts, and Chapel. The fastest sequence of corners in world motorsport.",
    strategyInsight: "High-speed lateral loads put massive energy into the tyres. A one-stop is possible but requires careful management of the front-left.",
    historicWeather: { dry: 40, mixed: 45, wet: 15 },
    last5Results: [
      { year: 2025, winner: "Hamilton", team: "Mercedes", startPos: 2 },
      { year: 2024, winner: "Hamilton", team: "Mercedes", startPos: 2 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2022, winner: "Sainz", team: "Ferrari", startPos: 1 },
      { year: 2021, winner: "Hamilton", team: "Mercedes", startPos: 2 }
    ],
    fastFact: "Silverstone was a World War II airfield. The three runways are still visible in the center of the circuit.",
    historicWeatherNote: "British weather is the ultimate wildcard. Silverstone can experience four seasons in one afternoon.",
    coordinates: { lat: 52.0786, lon: -1.0169 },
    svgPath: "M 10 80 L 30 20 L 70 10 L 90 40 L 80 90 L 40 80 Z", // Silverstone shape
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 24, driver: null }], notes: "Standard Silverstone. High lateral loads on front-left." },
        { id: "s_m_m", label: "2-stop: Soft → Medium → Medium", compounds: ["soft", "medium", "medium"], pitWindows: [{ lap: 18, driver: null }, { lap: 38, driver: null }], notes: "Aggressive. Better if track temps are high." }
      ],
      pitTimeLoss: 22,
      safetyCarProbability: 80,
      overtakingDifficulty: 5,
      tyreWearMultiplier: 1.4
    }
  },
  {
    id: "hungary",
    name: "Hungarian Grand Prix",
    country: "Hungary",
    flag: "🇭🇺",
    round: 13,
    circuitLength: 4.381,
    laps: 70,
    raceDistance: 306.630,
    lapRecord: "1:16.627",
    lapRecordHolder: "Lewis Hamilton",
    lapRecordYear: 2020,
    dnaStats: {
      topSpeed: 305,
      slowCorners: 5,
      mediumCorners: 7,
      fastCorners: 2,
      drsZones: 2,
      overtakingDifficulty: 9,
      tyreWear: 6,
      weatherWildcard: 4,
      safetyCar5YearAvg: 20,
      avgPitStops: 2.1
    },
    theOneStatThatDefinesThisCircuit: "'Monaco without the walls'. A relentless sequence of corners with no time to breathe.",
    strategyInsight: "High downforce is essential. Overtaking is difficult, so strategy often revolves around the 'overcut' to gain positions during pit stops.",
    historicWeather: { dry: 80, mixed: 15, wet: 5 },
    last5Results: [
      { year: 2025, winner: "Piastri", team: "McLaren", startPos: 2 },
      { year: 2024, winner: "Piastri", team: "McLaren", startPos: 2 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 2 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 10 },
      { year: 2021, winner: "Ocon", team: "Alpine", startPos: 8 }
    ],
    fastFact: "The Hungaroring was the first F1 circuit to be built behind the 'Iron Curtain' in 1986.",
    historicWeatherNote: "Budapest in July is usually a furnace, but the 2021 race showed how a wet start can flip the field.",
    coordinates: { lat: 47.5831, lon: 19.2486 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 2,
      viableStrategies: [
        { id: "s_m_m", label: "2-stop: Soft → Medium → Medium", compounds: ["soft", "medium", "medium"], pitWindows: [{ lap: 18, driver: null }, { lap: 42, driver: null }], notes: "Standard Hungary. Track position is key, but deg is high." },
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 30, driver: null }], notes: "Very difficult. Only for the best tyre managers." }
      ],
      pitTimeLoss: 21,
      safetyCarProbability: 20,
      overtakingDifficulty: 9,
      tyreWearMultiplier: 1.2
    }
  },
  {
    id: "belgium",
    name: "Belgian Grand Prix",
    country: "Belgium",
    flag: "🇧🇪",
    round: 14,
    circuitLength: 7.004,
    laps: 44,
    raceDistance: 308.052,
    lapRecord: "1:46.286",
    lapRecordHolder: "Valtteri Bottas",
    lapRecordYear: 2018,
    dnaStats: {
      topSpeed: 345,
      slowCorners: 3,
      mediumCorners: 6,
      fastCorners: 10,
      drsZones: 2,
      overtakingDifficulty: 3,
      tyreWear: 7,
      weatherWildcard: 10,
      safetyCar5YearAvg: 100,
      avgPitStops: 1.2
    },
    theOneStatThatDefinesThisCircuit: "Eau Rouge and Raidillon. Drivers experience 5G of vertical compression at the bottom of the hill.",
    strategyInsight: "The longest track in F1. It can be raining at one end of the circuit and bone dry at the other, making tyre choice a gamble.",
    historicWeather: { dry: 30, mixed: 40, wet: 30 },
    last5Results: [
      { year: 2025, winner: "Hamilton", team: "Mercedes", startPos: 3 },
      { year: 2024, winner: "Hamilton", team: "Mercedes", startPos: 3 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 6 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 14 },
      { year: 2021, winner: "Verstappen", team: "Red Bull", startPos: 1 }
    ],
    fastFact: "Spa-Francorchamps is so large that it spans across two different municipalities in Belgium.",
    historicWeatherNote: "Spa 2021 started behind the safety car in heavy rain, completed just 3 laps, and still counted as a race. Half points were awarded.",
    coordinates: { lat: 50.4372, lon: 5.9714 },
    svgPath: "M 10 10 L 90 20 L 80 90 L 20 80 L 10 50 Z", // Spa shape
    strategyProfile: {
      recommendedStops: 2,
      viableStrategies: [
        { id: "s_m_s", label: "2-stop: Soft → Medium → Soft", compounds: ["soft", "medium", "soft"], pitWindows: [{ lap: 14, driver: null }, { lap: 32, driver: null }], notes: "Aggressive. Best if starting from the front." },
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 20, driver: null }], notes: "Conservative. Banking on clean air." }
      ],
      pitTimeLoss: 21,
      safetyCarProbability: 55,
      overtakingDifficulty: 4,
      tyreWearMultiplier: 1.3
    }
  },
  {
    id: "netherlands",
    name: "Dutch Grand Prix",
    country: "Netherlands",
    flag: "🇳🇱",
    round: 15,
    circuitLength: 4.259,
    laps: 72,
    raceDistance: 306.587,
    lapRecord: "1:11.097",
    lapRecordHolder: "Lewis Hamilton",
    lapRecordYear: 2021,
    dnaStats: {
      topSpeed: 310,
      slowCorners: 4,
      mediumCorners: 6,
      fastCorners: 4,
      drsZones: 2,
      overtakingDifficulty: 8,
      tyreWear: 6,
      weatherWildcard: 6,
      safetyCar5YearAvg: 60,
      avgPitStops: 1.9
    },
    theOneStatThatDefinesThisCircuit: "Turn 3 and Turn 14 feature banking of up to 18 degrees — twice as steep as Indianapolis.",
    strategyInsight: "Short, intense lap with no room for error. The banking allows for unique racing lines, but overtaking remains a challenge.",
    historicWeather: { dry: 60, mixed: 30, wet: 10 },
    last5Results: [
      { year: 2025, winner: "Norris", team: "McLaren", startPos: 1 },
      { year: 2024, winner: "Norris", team: "McLaren", startPos: 1 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2021, winner: "Verstappen", team: "Red Bull", startPos: 1 }
    ],
    fastFact: "Zandvoort is located right on the North Sea coast, meaning sand on the track is a constant hazard.",
    historicWeatherNote: "The coastal location means strong winds and sudden rain from the North Sea are common.",
    coordinates: { lat: 52.3888, lon: 4.5409 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 30, driver: null }], notes: "Standard Zandvoort. Hard to overtake, so track position is key." },
        { id: "s_m", label: "1-stop: Soft → Medium", compounds: ["soft", "medium"], pitWindows: [{ lap: 22, driver: null }], notes: "Aggressive undercut." }
      ],
      pitTimeLoss: 21,
      safetyCarProbability: 60,
      overtakingDifficulty: 8,
      tyreWearMultiplier: 1.1
    }
  },
  {
    id: "monza",
    name: "Italian Grand Prix",
    country: "Italy",
    flag: "🇮🇹",
    round: 16,
    circuitLength: 5.793,
    laps: 53,
    raceDistance: 306.720,
    lapRecord: "1:21.046",
    lapRecordHolder: "Rubens Barrichello",
    lapRecordYear: 2004,
    dnaStats: {
      topSpeed: 360,
      slowCorners: 3,
      mediumCorners: 2,
      fastCorners: 6,
      drsZones: 2,
      overtakingDifficulty: 4,
      tyreWear: 4,
      weatherWildcard: 3,
      safetyCar5YearAvg: 40,
      avgPitStops: 1.1
    },
    theOneStatThatDefinesThisCircuit: "The Temple of Speed. 80% of the lap is spent at full throttle.",
    strategyInsight: "Teams run ultra-low downforce 'Monza wings'. Braking for the first chicane from 350km/h is the biggest challenge of the race.",
    historicWeather: { dry: 85, mixed: 10, wet: 5 },
    last5Results: [
      { year: 2025, winner: "Leclerc", team: "Ferrari", startPos: 4 },
      { year: 2024, winner: "Leclerc", team: "Ferrari", startPos: 4 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 2 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 7 },
      { year: 2021, winner: "Ricciardo", team: "McLaren", startPos: 2 }
    ],
    fastFact: "Monza is the oldest purpose-built motor racing circuit in mainland Europe, opened in 1922.",
    historicWeatherNote: "Monza is typically hot and dry, but the 2008 race saw a young Sebastian Vettel win in a torrential downpour.",
    coordinates: { lat: 45.6156, lon: 9.2811 },
    svgPath: "M 20 10 L 80 10 L 90 90 L 10 90 Z", // Monza shape
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 24, driver: null }], notes: "Standard Monza. Low downforce means less tyre energy." },
        { id: "s_h", label: "1-stop: Soft → Hard", compounds: ["soft", "hard"], pitWindows: [{ lap: 18, driver: null }], notes: "Aggressive start to gain positions." }
      ],
      pitTimeLoss: 24,
      safetyCarProbability: 40,
      overtakingDifficulty: 4,
      tyreWearMultiplier: 0.9
    }
  },
  {
    id: "azerbaijan",
    name: "Azerbaijan Grand Prix",
    country: "Azerbaijan",
    flag: "🇦🇿",
    round: 17,
    circuitLength: 6.003,
    laps: 51,
    raceDistance: 306.049,
    lapRecord: "1:43.009",
    lapRecordHolder: "Charles Leclerc",
    lapRecordYear: 2019,
    dnaStats: {
      topSpeed: 350,
      slowCorners: 12,
      mediumCorners: 6,
      fastCorners: 2,
      drsZones: 2,
      overtakingDifficulty: 3,
      tyreWear: 5,
      weatherWildcard: 4,
      safetyCar5YearAvg: 100,
      avgPitStops: 1.2
    },
    theOneStatThatDefinesThisCircuit: "The 2.2km main straight is the longest in F1, allowing for incredible slipstreaming battles.",
    strategyInsight: "A track of extremes: a tight, twisty castle section and a massive flat-out straight. Finding the right downforce compromise is impossible.",
    historicWeather: { dry: 90, mixed: 8, wet: 2 },
    last5Results: [
      { year: 2025, winner: "Piastri", team: "McLaren", startPos: 2 },
      { year: 2024, winner: "Piastri", team: "McLaren", startPos: 2 },
      { year: 2023, winner: "Perez", team: "Red Bull", startPos: 3 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 3 },
      { year: 2021, winner: "Perez", team: "Red Bull", startPos: 6 }
    ],
    fastFact: "The circuit passes through Baku's Old City, with the track narrowing to just 7.6 meters at Turn 8.",
    historicWeatherNote: "Baku is the 'City of Winds'. Strong gusts can significantly affect the cars' stability on the long straights.",
    coordinates: { lat: 40.3725, lon: 49.8533 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 20, driver: null }], notes: "Standard Baku. Safety car often dictates the window." },
        { id: "s_h", label: "1-stop: Soft → Hard", compounds: ["soft", "hard"], pitWindows: [{ lap: 12, driver: null }], notes: "Aggressive early gain." }
      ],
      pitTimeLoss: 21,
      safetyCarProbability: 100,
      overtakingDifficulty: 3,
      tyreWearMultiplier: 1.0
    }
  },
  {
    id: "singapore",
    name: "Singapore Grand Prix",
    country: "Singapore",
    flag: "🇸🇬",
    round: 18,
    circuitLength: 4.940,
    laps: 62,
    raceDistance: 306.143,
    lapRecord: "1:35.867",
    lapRecordHolder: "Lewis Hamilton",
    lapRecordYear: 2023,
    dnaStats: {
      topSpeed: 305,
      slowCorners: 10,
      mediumCorners: 7,
      fastCorners: 2,
      drsZones: 3,
      overtakingDifficulty: 9,
      tyreWear: 7,
      weatherWildcard: 8,
      safetyCar5YearAvg: 100,
      avgPitStops: 1.3
    },
    theOneStatThatDefinesThisCircuit: "Drivers lose up to 3kg in body weight during the race due to extreme heat and humidity.",
    strategyInsight: "The most physically demanding race of the year. The high probability of a Safety Car often dictates the pit window.",
    historicWeather: { dry: 50, mixed: 35, wet: 15 },
    last5Results: [
      { year: 2025, winner: "Norris", team: "McLaren", startPos: 1 },
      { year: 2024, winner: "Norris", team: "McLaren", startPos: 1 },
      { year: 2023, winner: "Sainz", team: "Ferrari", startPos: 1 },
      { year: 2022, winner: "Perez", team: "Red Bull", startPos: 2 },
      { year: 2019, winner: "Vettel", team: "Ferrari", startPos: 3 }
    ],
    fastFact: "Singapore hosted the first-ever night race in Formula 1 history in 2008.",
    historicWeatherNote: "Singapore is hot and humid year-round. Sudden tropical storms are common, often delaying the start of the race.",
    coordinates: { lat: 1.2914, lon: 103.864 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 28, driver: null }], notes: "Standard Singapore. Longest race of the year." },
        { id: "s_h", label: "1-stop: Soft → Hard", compounds: ["soft", "hard"], pitWindows: [{ lap: 20, driver: null }], notes: "Aggressive. Needs a safety car." }
      ],
      pitTimeLoss: 23,
      safetyCarProbability: 100,
      overtakingDifficulty: 9,
      tyreWearMultiplier: 1.2
    }
  },
  {
    id: "usa",
    name: "United States Grand Prix",
    country: "USA",
    flag: "🇺🇸",
    round: 19,
    circuitLength: 5.513,
    laps: 56,
    raceDistance: 308.405,
    lapRecord: "1:36.169",
    lapRecordHolder: "Charles Leclerc",
    lapRecordYear: 2019,
    dnaStats: {
      topSpeed: 325,
      slowCorners: 6,
      mediumCorners: 6,
      fastCorners: 8,
      drsZones: 2,
      overtakingDifficulty: 4,
      tyreWear: 7,
      weatherWildcard: 5,
      safetyCar5YearAvg: 40,
      avgPitStops: 2.1
    },
    theOneStatThatDefinesThisCircuit: "Turn 1 features a massive 30-meter climb to a blind apex, the steepest in F1.",
    strategyInsight: "A mix of high-speed Esses and heavy braking zones. The bumpy surface can cause stability issues under braking.",
    historicWeather: { dry: 85, mixed: 10, wet: 5 },
    last5Results: [
      { year: 2025, winner: "Leclerc", team: "Ferrari", startPos: 4 },
      { year: 2024, winner: "Leclerc", team: "Ferrari", startPos: 4 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 6 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 2 },
      { year: 2021, winner: "Verstappen", team: "Red Bull", startPos: 1 }
    ],
    fastFact: "The circuit layout includes sections inspired by Silverstone, Hockenheim, and Istanbul Park.",
    historicWeatherNote: "Austin can experience extreme heat or sudden cold fronts. The 2015 race was famously hit by a massive storm.",
    coordinates: { lat: 30.1328, lon: -97.6411 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 2,
      viableStrategies: [
        { id: "s_m_m", label: "2-stop: Soft → Medium → Medium", compounds: ["soft", "medium", "medium"], pitWindows: [{ lap: 14, driver: null }, { lap: 36, driver: null }], notes: "Standard Austin. High deg and bumpy surface." },
        { id: "m_h_m", label: "2-stop: Medium → Hard → Medium", compounds: ["medium", "hard", "medium"], pitWindows: [{ lap: 18, driver: null }, { lap: 40, driver: null }], notes: "More robust strategy." }
      ],
      pitTimeLoss: 22,
      safetyCarProbability: 40,
      overtakingDifficulty: 4,
      tyreWearMultiplier: 1.3
    }
  },
  {
    id: "mexico",
    name: "Mexico City Grand Prix",
    country: "Mexico",
    flag: "🇲🇽",
    round: 20,
    circuitLength: 4.304,
    laps: 71,
    raceDistance: 305.354,
    lapRecord: "1:17.774",
    lapRecordHolder: "Valtteri Bottas",
    lapRecordYear: 2021,
    dnaStats: {
      topSpeed: 355,
      slowCorners: 6,
      mediumCorners: 6,
      fastCorners: 4,
      drsZones: 3,
      overtakingDifficulty: 6,
      tyreWear: 5,
      weatherWildcard: 4,
      safetyCar5YearAvg: 60,
      avgPitStops: 1.2
    },
    theOneStatThatDefinesThisCircuit: "2,200 meters above sea level. The thin air reduces downforce by 25% and makes cooling a nightmare.",
    strategyInsight: "Cars run Monaco-spec wings but achieve Monza-spec speeds due to the low air density. Engine and brake cooling are the biggest technical hurdles.",
    historicWeather: { dry: 80, mixed: 15, wet: 5 },
    last5Results: [
      { year: 2025, winner: "Sainz", team: "Ferrari", startPos: 1 },
      { year: 2024, winner: "Sainz", team: "Ferrari", startPos: 1 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 3 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2021, winner: "Verstappen", team: "Red Bull", startPos: 3 }
    ],
    fastFact: "The circuit passes through the Foro Sol, an old baseball stadium that now houses 30,000 screaming fans.",
    historicWeatherNote: "The high altitude means the weather is often cool and dry, but rain can arrive quickly in the late afternoon.",
    coordinates: { lat: 19.4042, lon: -99.0907 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 30, driver: null }], notes: "Standard Mexico. Cooling is the main issue." },
        { id: "s_m", label: "1-stop: Soft → Medium", compounds: ["soft", "medium"], pitWindows: [{ lap: 22, driver: null }], notes: "Aggressive start." }
      ],
      pitTimeLoss: 21,
      safetyCarProbability: 60,
      overtakingDifficulty: 6,
      tyreWearMultiplier: 0.9
    }
  },
  {
    id: "brazil",
    name: "São Paulo Grand Prix",
    country: "Brazil",
    flag: "🇧🇷",
    round: 21,
    circuitLength: 4.309,
    laps: 71,
    raceDistance: 305.879,
    lapRecord: "1:10.540",
    lapRecordHolder: "Valtteri Bottas",
    lapRecordYear: 2018,
    dnaStats: {
      topSpeed: 330,
      slowCorners: 4,
      mediumCorners: 5,
      fastCorners: 6,
      drsZones: 2,
      overtakingDifficulty: 4,
      tyreWear: 7,
      weatherWildcard: 9,
      safetyCar5YearAvg: 60,
      avgPitStops: 2.1
    },
    theOneStatThatDefinesThisCircuit: "The weather can change in seconds. Interlagos is famous for its sudden, torrential downpours.",
    strategyInsight: "A short, flowing lap with plenty of overtaking opportunities. The climb from the final corner to the finish line is a classic slipstream battle.",
    historicWeather: { dry: 50, mixed: 35, wet: 15 },
    last5Results: [
      { year: 2025, winner: "Verstappen", team: "Red Bull", startPos: 17 },
      { year: 2024, winner: "Verstappen", team: "Red Bull", startPos: 17 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2022, winner: "Russell", team: "Mercedes", startPos: 1 },
      { year: 2021, winner: "Hamilton", team: "Mercedes", startPos: 10 }
    ],
    fastFact: "Interlagos means 'between lakes', as the track was built between two large reservoirs.",
    historicWeatherNote: "Interlagos is the king of weather drama. The 2008 and 2012 title deciders were both defined by changing rain conditions.",
    coordinates: { lat: -23.7036, lon: -46.6997 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 2,
      viableStrategies: [
        { id: "s_m_m", label: "2-stop: Soft → Medium → Medium", compounds: ["soft", "medium", "medium"], pitWindows: [{ lap: 18, driver: null }, { lap: 42, driver: null }], notes: "Standard Interlagos. Short lap means many stops." },
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 32, driver: null }], notes: "Difficult but possible if track is cool." }
      ],
      pitTimeLoss: 20,
      safetyCarProbability: 60,
      overtakingDifficulty: 4,
      tyreWearMultiplier: 1.2
    }
  },
  {
    id: "vegas",
    name: "Las Vegas Grand Prix",
    country: "USA",
    flag: "🇺🇸",
    round: 22,
    circuitLength: 6.201,
    laps: 50,
    raceDistance: 310.050,
    lapRecord: "1:35.490",
    lapRecordHolder: "Oscar Piastri",
    lapRecordYear: 2023,
    dnaStats: {
      topSpeed: 350,
      slowCorners: 4,
      mediumCorners: 8,
      fastCorners: 5,
      drsZones: 2,
      overtakingDifficulty: 4,
      tyreWear: 5,
      weatherWildcard: 3,
      safetyCar5YearAvg: 100,
      avgPitStops: 1.2
    },
    theOneStatThatDefinesThisCircuit: "The 1.9km Strip straight allows for multiple overtakes per lap, making it one of the best tracks for racing.",
    strategyInsight: "Cold night temperatures make tyre warmup the biggest challenge. Low downforce is key for the massive straights.",
    historicWeather: { dry: 95, mixed: 4, wet: 1 },
    last5Results: [
      { year: 2025, winner: "Russell", team: "Mercedes", startPos: 1 },
      { year: 2024, winner: "Russell", team: "Mercedes", startPos: 1 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 2 }
    ],
    fastFact: "The circuit passes iconic landmarks like the Caesars Palace, the Bellagio, and the Venetian.",
    historicWeatherNote: "Vegas in November is surprisingly cold at night, with track temperatures dropping below 15°C.",
    coordinates: { lat: 36.1147, lon: -115.173 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 22, driver: null }], notes: "Standard Vegas. Cold track temps are the challenge." },
        { id: "s_h", label: "1-stop: Soft → Hard", compounds: ["soft", "hard"], pitWindows: [{ lap: 14, driver: null }], notes: "Aggressive start." }
      ],
      pitTimeLoss: 21,
      safetyCarProbability: 60,
      overtakingDifficulty: 4,
      tyreWearMultiplier: 0.8
    }
  },
  {
    id: "qatar",
    name: "Qatar Grand Prix",
    country: "Qatar",
    flag: "🇶🇦",
    round: 23,
    circuitLength: 5.419,
    laps: 57,
    raceDistance: 308.611,
    lapRecord: "1:24.319",
    lapRecordHolder: "Max Verstappen",
    lapRecordYear: 2023,
    dnaStats: {
      topSpeed: 320,
      slowCorners: 1,
      mediumCorners: 6,
      fastCorners: 9,
      drsZones: 1,
      overtakingDifficulty: 7,
      tyreWear: 10,
      weatherWildcard: 2,
      safetyCar5YearAvg: 20,
      avgPitStops: 3.0
    },
    theOneStatThatDefinesThisCircuit: "Extreme lateral loads. In 2023, tyres were limited to 18 laps for safety reasons.",
    strategyInsight: "A high-speed rollercoaster. The wind can blow sand onto the track, significantly affecting grip levels from lap to lap.",
    historicWeather: { dry: 98, mixed: 2, wet: 0 },
    last5Results: [
      { year: 2025, winner: "Verstappen", team: "Red Bull", startPos: 2 },
      { year: 2024, winner: "Verstappen", team: "Red Bull", startPos: 2 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2021, winner: "Hamilton", team: "Mercedes", startPos: 1 }
    ],
    fastFact: "Lusail was originally built for MotoGP and hosted its first F1 race in 2021.",
    historicWeatherNote: "Qatar is hot and dry, but strong winds can blow sand onto the track, creating a slippery surface.",
    coordinates: { lat: 25.49, lon: 51.4542 },
    svgPath: "M 20 20 L 80 20 L 80 80 L 20 80 Z", // Placeholder
    strategyProfile: {
      recommendedStops: 3,
      viableStrategies: [
        { id: "s_m_m_s", label: "3-stop: Soft → Medium → Medium → Soft", compounds: ["soft", "medium", "medium", "soft"], pitWindows: [{ lap: 12, driver: null }, { lap: 28, driver: null }, { lap: 44, driver: null }], notes: "Extreme tyre wear due to high-speed corners." },
        { id: "m_m_h", label: "2-stop: Medium → Medium → Hard", compounds: ["medium", "medium", "hard"], pitWindows: [{ lap: 18, driver: null }, { lap: 38, driver: null }], notes: "Risky. Only if tyre management is perfect." }
      ],
      pitTimeLoss: 22,
      safetyCarProbability: 20,
      overtakingDifficulty: 5,
      tyreWearMultiplier: 1.8
    }
  },
  {
    id: "abu_dhabi",
    name: "Abu Dhabi Grand Prix",
    country: "UAE",
    flag: "🇦🇪",
    round: 24,
    circuitLength: 5.281,
    laps: 58,
    raceDistance: 306.183,
    lapRecord: "1:26.103",
    lapRecordHolder: "Max Verstappen",
    lapRecordYear: 2021,
    dnaStats: {
      topSpeed: 325,
      slowCorners: 6,
      mediumCorners: 6,
      fastCorners: 4,
      drsZones: 2,
      overtakingDifficulty: 6,
      tyreWear: 5,
      weatherWildcard: 1,
      safetyCar5YearAvg: 40,
      avgPitStops: 1.2
    },
    theOneStatThatDefinesThisCircuit: "The twilight race. Track temperatures drop by up to 10°C as the sun sets.",
    strategyInsight: "A mix of high-speed sweeps and slow, technical sections. Traction out of Turn 7 is vital for the long back straight.",
    historicWeather: { dry: 99, mixed: 1, wet: 0 },
    last5Results: [
      { year: 2025, winner: "Norris", team: "McLaren", startPos: 1 },
      { year: 2024, winner: "Norris", team: "McLaren", startPos: 1 },
      { year: 2023, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2022, winner: "Verstappen", team: "Red Bull", startPos: 1 },
      { year: 2021, winner: "Verstappen", team: "Red Bull", startPos: 2 }
    ],
    fastFact: "Yas Marina is the most expensive F1 circuit ever built, costing an estimated $1 billion.",
    historicWeatherNote: "Abu Dhabi is consistently dry and hot, with the twilight start providing a unique challenge as the track cools down.",
    coordinates: { lat: 24.4672, lon: 54.6031 },
    svgPath: "M 10 10 L 90 10 L 90 90 L 10 90 Z", // Abu Dhabi shape
    strategyProfile: {
      recommendedStops: 1,
      viableStrategies: [
        { id: "m_h", label: "1-stop: Medium → Hard", compounds: ["medium", "hard"], pitWindows: [{ lap: 22, driver: null }], notes: "Standard Abu Dhabi strategy. Track position is key." },
        { id: "s_h", label: "1-stop: Soft → Hard", compounds: ["soft", "hard"], pitWindows: [{ lap: 16, driver: null }], notes: "Aggressive start to gain positions." }
      ],
      pitTimeLoss: 22,
      safetyCarProbability: 40,
      overtakingDifficulty: 6,
      tyreWearMultiplier: 1.0
    }
  }
];
