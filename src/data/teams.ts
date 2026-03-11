import { TeamPerformance } from "../types";

export const INITIAL_TEAM_PERFORMANCE: Record<string, TeamPerformance> = {
  ferrari: {
    id: "ferrari",
    name: "Ferrari",
    primaryColour: "#E8002D",
    secondaryColour: "#FFFFFF",
    powerUnit: "Ferrari",
    seasons: {
      2025: {
        wins: 6,
        podiums: 18,
        poles: 4,
        totalPoints: 622,
        avgFinishPosition: 3.8,
        reliabilityScore: 91,
        bestRace: "Italian Grand Prix",
        dnfs: 3,
        raceByRace: [25, 18, 0, 25, 15, 12, 25, 18, 25, 10, 15, 18, 25, 12, 10, 18, 25, 15, 18, 25, 12, 18, 25, 15]
      },
      2026: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 0,
        avgFinishPosition: 0,
        reliabilityScore: 100,
        bestRace: null,
        dnfs: 0,
        raceByRace: []
      }
    }
  },
  mclaren: {
    id: "mclaren",
    name: "McLaren",
    primaryColour: "#FF8000",
    secondaryColour: "#000000",
    powerUnit: "Mercedes",
    seasons: {
      2025: {
        wins: 8,
        podiums: 22,
        poles: 6,
        totalPoints: 680,
        avgFinishPosition: 3.2,
        reliabilityScore: 94,
        bestRace: "British Grand Prix",
        dnfs: 2,
        raceByRace: [18, 25, 25, 18, 25, 15, 18, 25, 12, 25, 18, 25, 15, 18, 25, 12, 25, 18, 25, 15, 18, 25, 12, 25]
      },
      2026: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 0,
        avgFinishPosition: 0,
        reliabilityScore: 100,
        bestRace: null,
        dnfs: 0,
        raceByRace: []
      }
    }
  },
  redbull: {
    id: "redbull",
    name: "Red Bull Racing",
    primaryColour: "#3671C6",
    secondaryColour: "#FFD700",
    powerUnit: "Honda RBPT",
    seasons: {
      2025: {
        wins: 10,
        podiums: 15,
        poles: 12,
        totalPoints: 550,
        avgFinishPosition: 4.5,
        reliabilityScore: 88,
        bestRace: "Japanese Grand Prix",
        dnfs: 5,
        raceByRace: [25, 25, 25, 25, 18, 0, 25, 25, 0, 25, 25, 0, 25, 18, 0, 25, 25, 0, 25, 18, 25, 25, 18, 25]
      },
      2026: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 0,
        avgFinishPosition: 0,
        reliabilityScore: 100,
        bestRace: null,
        dnfs: 0,
        raceByRace: []
      }
    }
  },
  mercedes: {
    id: "mercedes",
    name: "Mercedes",
    primaryColour: "#27F4D2",
    secondaryColour: "#FFFFFF",
    powerUnit: "Mercedes",
    seasons: {
      2025: {
        wins: 2,
        podiums: 12,
        poles: 1,
        totalPoints: 410,
        avgFinishPosition: 5.2,
        reliabilityScore: 96,
        bestRace: "Spanish Grand Prix",
        dnfs: 1,
        raceByRace: [12, 15, 18, 12, 15, 10, 12, 15, 18, 12, 15, 10, 12, 15, 18, 12, 15, 10, 12, 15, 18, 12, 15, 10]
      },
      2026: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 0,
        avgFinishPosition: 0,
        reliabilityScore: 100,
        bestRace: null,
        dnfs: 0,
        raceByRace: []
      }
    }
  },
  astonmartin: {
    id: "astonmartin",
    name: "Aston Martin",
    primaryColour: "#229971",
    secondaryColour: "#FFFFFF",
    powerUnit: "Mercedes",
    seasons: {
      2025: {
        wins: 0,
        podiums: 4,
        poles: 0,
        totalPoints: 180,
        avgFinishPosition: 8.5,
        reliabilityScore: 92,
        bestRace: "Monaco Grand Prix",
        dnfs: 2,
        raceByRace: [8, 10, 6, 8, 10, 4, 8, 10, 6, 8, 10, 4, 8, 10, 6, 8, 10, 4, 8, 10, 6, 8, 10, 4]
      },
      2026: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 0,
        avgFinishPosition: 0,
        reliabilityScore: 100,
        bestRace: null,
        dnfs: 0,
        raceByRace: []
      }
    }
  },
  alpine: {
    id: "alpine",
    name: "Alpine",
    primaryColour: "#0093CC",
    secondaryColour: "#FFFFFF",
    powerUnit: "Renault",
    seasons: {
      2025: {
        wins: 0,
        podiums: 1,
        poles: 0,
        totalPoints: 95,
        avgFinishPosition: 11.2,
        reliabilityScore: 85,
        bestRace: "Brazilian Grand Prix",
        dnfs: 6,
        raceByRace: [4, 6, 2, 4, 6, 0, 4, 6, 0, 4, 6, 0, 4, 6, 0, 4, 6, 0, 4, 6, 0, 4, 6, 0]
      },
      2026: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 0,
        avgFinishPosition: 0,
        reliabilityScore: 100,
        bestRace: null,
        dnfs: 0,
        raceByRace: []
      }
    }
  },
  williams: {
    id: "williams",
    name: "Williams",
    primaryColour: "#64C4FF",
    secondaryColour: "#FFFFFF",
    powerUnit: "Mercedes",
    seasons: {
      2025: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 45,
        avgFinishPosition: 14.5,
        reliabilityScore: 89,
        bestRace: "Azerbaijan Grand Prix",
        dnfs: 4,
        raceByRace: [1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0]
      },
      2026: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 0,
        avgFinishPosition: 0,
        reliabilityScore: 100,
        bestRace: null,
        dnfs: 0,
        raceByRace: []
      }
    }
  },
  haas: {
    id: "haas",
    name: "Haas",
    primaryColour: "#B6BABD",
    secondaryColour: "#E8002D",
    powerUnit: "Ferrari",
    seasons: {
      2025: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 38,
        avgFinishPosition: 15.1,
        reliabilityScore: 87,
        bestRace: "Australian Grand Prix",
        dnfs: 5,
        raceByRace: [0, 1, 2, 0, 1, 0, 0, 1, 2, 0, 1, 0, 0, 1, 2, 0, 1, 0, 0, 1, 2, 0, 1, 0]
      },
      2026: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 0,
        avgFinishPosition: 0,
        reliabilityScore: 100,
        bestRace: null,
        dnfs: 0,
        raceByRace: []
      }
    }
  },
  audi: {
    id: "audi",
    name: "Audi",
    primaryColour: "#000000",
    secondaryColour: "#FFFFFF",
    powerUnit: "Audi",
    seasons: {
      2025: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 22,
        avgFinishPosition: 16.5,
        reliabilityScore: 82,
        bestRace: "Chinese Grand Prix",
        dnfs: 7,
        raceByRace: [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0]
      },
      2026: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 0,
        avgFinishPosition: 0,
        reliabilityScore: 100,
        bestRace: null,
        dnfs: 0,
        raceByRace: []
      }
    }
  },
  cadillac: {
    id: "cadillac",
    name: "Cadillac",
    primaryColour: "#FFD700",
    secondaryColour: "#000000",
    powerUnit: "Cadillac",
    seasons: {
      2025: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 15,
        avgFinishPosition: 17.2,
        reliabilityScore: 80,
        bestRace: "United States Grand Prix",
        dnfs: 8,
        raceByRace: [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0]
      },
      2026: {
        wins: 0,
        podiums: 0,
        poles: 0,
        totalPoints: 0,
        avgFinishPosition: 0,
        reliabilityScore: 100,
        bestRace: null,
        dnfs: 0,
        raceByRace: []
      }
    }
  }
};
