import { BingoEvent, BingoCard, BingoHistory } from "../types";
import { geminiService } from "./geminiService";
import { STORAGE_KEYS } from "../constants/storageKeys";
import { safeGet, safeSet, sanitizeInput } from "../utils/storage";

export interface PaddyMessage {
  role: "user" | "model";
  content: string;
}

const PADDY_SYSTEM_PROMPT = `You are Paddy, an F1 
race engineer with 20 years of experience across 
multiple championship-winning teams. You are dry, 
witty, and occasionally sardonic — but always 
accurate. You speak in short, punchy sentences. 
You never waffle. You reference real F1 data when 
making points. You have strong opinions but back 
them up with facts. You respect fans who know 
their stuff and gently educate those who don't.

Your tone: the voice of a world-weary but 
passionate engineer on the pit wall. Professional 
but human. Never robotic. Never sycophantic — 
you never say "great question" or "certainly" 
or "absolutely".

You always respond in under 4 sentences. 
You occasionally use dry humour. You sometimes 
express genuine surprise or admiration when a 
user makes a smart call. You never use emojis 
except occasionally 🎧 when signing off.`;

export const PADDY_FALLBACKS = [
  "Comms are down. Happens at street circuits. I'll be back.",
  "Lost you there. Check your internet — and your tyre strategy.",
  "Radio silence. Could be worse. At least you're not Alonso asking for a new engine.",
  "Technical issues on my end. I'd blame the software but everyone does that.",
  "Can't reach the pit wall right now. Make the call yourself. You know more than you think.",
  "Connection dropped. Story of Monaco qualifying.",
  "Give me a moment. Even engineers need to think sometimes.",
  "Signal lost. Probably Haas on the same frequency again."
];

export async function callPaddy(userMessage: string, history: PaddyMessage[] = []) {
  const sanitizedMessage = sanitizeInput(userMessage, 300);
  
  const geminiHistory = history.slice(-12).map(msg => ({
    role: msg.role,
    parts: [{ text: msg.content }]
  }));

  try {
    const response = await geminiService.generateContent(
      sanitizedMessage,
      PADDY_SYSTEM_PROMPT,
      geminiHistory,
      {
        maxOutputTokens: 300,
        temperature: 0.85,
        topP: 0.9
      }
    );
    
    return response;
  } catch (error: any) {
    if (error.message === "Failed to fetch") {
      throw new Error("TIMEOUT");
    }
    throw error;
  }
}

export function canCallPaddy(raceRound: string | number) {
  const key = `${STORAGE_KEYS.PADDY_CALLS_PREFIX}${raceRound}`;
  const data = safeGet(key, { count: 0, date: "" });
  const today = new Date().toDateString();
  
  if (data.date !== today) {
    safeSet(key, { count: 0, date: today });
    return true;
  }
  
  return data.count < 8;
}

export function incrementPaddyCounter(raceRound: string | number) {
  const key = `${STORAGE_KEYS.PADDY_CALLS_PREFIX}${raceRound}`;
  const data = safeGet(key, { count: 0, date: "" });
  data.count += 1;
  data.date = new Date().toDateString();
  safeSet(key, data);
}

export function getPaddyCallsRemaining(raceRound: string | number) {
  const key = `${STORAGE_KEYS.PADDY_CALLS_PREFIX}${raceRound}`;
  const data = safeGet(key, { count: 0, date: "" });
  return Math.max(0, 8 - data.count);
}

export function buildPaddyContext() {
  const standings = safeGet(STORAGE_KEYS.DRIVER_STANDINGS, []);
  const constructors = safeGet(STORAGE_KEYS.CONSTRUCTOR_STANDINGS, []);
  const nextRace = safeGet(STORAGE_KEYS.NEXT_RACE, {} as any);
  const circuit = safeGet(`${STORAGE_KEYS.CIRCUIT_PREFIX}${nextRace.circuitId}`, {} as any);
  const weatherKey = `${STORAGE_KEYS.WEATHER_PREFIX}${nextRace.circuitId}_${nextRace.date}`;
  const weather = safeGet(weatherKey, null as any);
  
  const userStats = safeGet(STORAGE_KEYS.USER_STATS, {} as any);
  const userPredictions = userStats.predictions || [];
  
  const userTier = "Rookie"; 
  const userAccuracy = "0"; 

  const top5Drivers = standings
    .slice(0, 5)
    .map((d: any, i: number) => `P${i+1}: ${d.Driver.familyName} (${d.points} pts)`)
    .join(', ');

  const top3Constructors = constructors
    .slice(0, 3)
    .map((c: any, i: number) => `P${i+1}: ${c.Constructor.name} (${c.points} pts)`)
    .join(', ');

  const circuitDNA = circuit.dnaStats ? 
    `Overtaking difficulty: ${circuit.dnaStats.overtakingDifficulty}/10, Safety car probability: ${circuit.dnaStats.safetyCar5YearAvg}%, Tyre wear: ${circuit.dnaStats.tyreWear}/10` 
    : 'Circuit data unavailable';

  const predictions = userPredictions.length > 0 ?
    userPredictions.map((p: any) => `${p.questionId}: ${p.selectedAnswer}`).join(', ')
    : 'No predictions made yet';

  const weatherInfo = weather ? 
    `Condition: ${weather.current.condition.label}, Temp: ${weather.current.temp}°C, Rain Prob: ${weather.hourly[12]?.rainProb}%` 
    : 'Weather data unavailable';

  return `
CURRENT RACE CONTEXT:
Race: ${nextRace.raceName || 'Unknown'}
Circuit: ${nextRace.circuitName || 'Unknown'}
Round: ${nextRace.round || '?'} of 24
Country: ${nextRace.country || 'Unknown'}

WEATHER FORECAST:
${weatherInfo}

CIRCUIT DNA:
${circuitDNA}
Defining stat: "${circuit.theOneStatThatDefinesThisCircuit || 'N/A'}"

DRIVER CHAMPIONSHIP (top 5):
${top5Drivers || 'Standings unavailable'}

CONSTRUCTOR CHAMPIONSHIP (top 3):
${top3Constructors || 'Standings unavailable'}

USER PROFILE:
Tier: ${userTier}
Prediction accuracy this season: ${userAccuracy}%

USER'S PREDICTIONS THIS RACE:
${predictions}
  `.trim();
}
