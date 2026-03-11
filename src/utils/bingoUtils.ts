import { BingoEvent, BingoCard } from "../types";
import { BINGO_EVENTS } from "../data/bingoEvents";

// Simple seeded random number generator
const seededRandom = (seed: string) => {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
  }
  
  return () => {
    h = Math.imul(48271, h) | 0;
    return (h >>> 0) / 2147483647;
  };
};

export const generateBingoCard = (userId: string, raceRound: number): BingoCard => {
  const seed = `${userId}-${raceRound}`;
  const random = seededRandom(seed);

  const common = BINGO_EVENTS.filter(e => e.probability === "high");
  const uncommon = BINGO_EVENTS.filter(e => e.probability === "medium");
  const rareOrLegendary = BINGO_EVENTS.filter(e => e.probability === "low" || e.probability === "very_low");

  const shuffle = <T>(array: T[]) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  // Select events
  const selectedCommon = shuffle(common).slice(0, 5);
  const selectedUncommon = shuffle(uncommon).slice(0, 3);
  const selectedRare = shuffle(rareOrLegendary).slice(0, 1);

  // The center square must be a common event
  const centerEvent = selectedCommon.pop()!;
  
  // Combine remaining events and shuffle them
  const remainingEvents = shuffle([...selectedCommon, ...selectedUncommon, ...selectedRare]);

  // Place in 3x3 grid
  const grid: BingoEvent[][] = [[], [], []];
  let eventIdx = 0;

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (r === 1 && c === 1) {
        grid[r][c] = centerEvent;
      } else {
        grid[r][c] = remainingEvents[eventIdx++];
      }
    }
  }

  return {
    card: grid,
    marked: [
      [false, false, false],
      [false, false, false],
      [false, false, false]
    ],
    generatedAt: Date.now(),
    linesCompleted: [],
    fullHouse: false
  };
};

export const checkBingoLines = (marked: boolean[][]): string[] => {
  const lines: string[] = [];

  // Rows
  for (let r = 0; r < 3; r++) {
    if (marked[r].every(v => v)) lines.push(`row-${r}`);
  }

  // Columns
  for (let c = 0; c < 3; c++) {
    if (marked[0][c] && marked[1][c] && marked[2][c]) lines.push(`col-${c}`);
  }

  // Diagonals
  if (marked[0][0] && marked[1][1] && marked[2][2]) lines.push("diag-0");
  if (marked[0][2] && marked[1][1] && marked[2][0]) lines.push("diag-1");

  return lines;
};

export const getEventXP = (probability: BingoEvent["probability"]): number => {
  switch (probability) {
    case "high": return 5;
    case "medium": return 8;
    case "low": return 15;
    case "very_low": return 30;
    default: return 0;
  }
};
