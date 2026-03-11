import { H2HChallenge, H2HParticipant, UserPrediction } from "../types";

export function generateChallengeCode(): string {
  // 8 character alphanumeric code
  // Uppercase, no ambiguous chars (no 0/O, no 1/I/l)
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export function encodeChallenge(challenge: H2HChallenge): string {
  try {
    return btoa(JSON.stringify(challenge));
  } catch (e) {
    console.error("Failed to encode challenge", e);
    return "";
  }
}

export function decodeChallenge(encoded: string): H2HChallenge | null {
  try {
    const decoded = atob(encoded);
    return JSON.parse(decoded);
  } catch (e) {
    console.error("Failed to decode challenge", e);
    return null;
  }
}

export function getH2HStatus(challenge: H2HChallenge, raceStartTime: string): H2HChallenge['status'] {
  const now = new Date();
  const start = new Date(raceStartTime);
  
  if (challenge.status === 'completed') return 'completed';
  
  if (now > start) {
    if (challenge.opponent.userId) {
      return 'locked';
    } else {
      return 'expired';
    }
  }
  
  if (challenge.opponent.userId) {
    return 'active';
  }
  
  return 'pending';
}

export function scorePredictions(predictions: UserPrediction[] | null, correctAnswers: Record<string, string> | null): number {
  if (!predictions || !correctAnswers) return 0;
  
  let score = 0;
  predictions.forEach(p => {
    if (correctAnswers[p.questionId] === p.selectedAnswer) {
      score += 10; // Base score per correct answer
    }
  });
  
  return score;
}
