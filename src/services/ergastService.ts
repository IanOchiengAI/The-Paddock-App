import { STORAGE_KEYS } from "../constants/storageKeys";
import { safeGet, safeSet } from "../utils/storage";
import { cachedFetch } from "../utils/api";

const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

interface CacheItem<T> {
  data: T;
  timestamp: number;
}

// Fallback data for when the API is completely unreachable
const MOCK_FALLBACKS: Record<string, any> = {
  [STORAGE_KEYS.SCHEDULE]: {
    MRData: {
      RaceTable: {
        Races: [
          {
            raceName: "Monaco Grand Prix",
            date: "2026-05-24",
            time: "13:00:00Z",
            Circuit: { Location: { country: "Monaco" } }
          }
        ]
      }
    }
  },
  [STORAGE_KEYS.DRIVER_STANDINGS]: {
    MRData: {
      StandingsTable: {
        StandingsLists: [{
          DriverStandings: [
            { position: "1", points: "450", wins: "12", Driver: { familyName: "Verstappen", code: "VER" }, Constructors: [{ name: "Red Bull" }] },
            { position: "2", points: "395", wins: "4", Driver: { familyName: "Norris", code: "NOR" }, Constructors: [{ name: "McLaren" }] }
          ]
        }]
      }
    }
  },
  [STORAGE_KEYS.LAST_RESULTS]: {
    MRData: {
      RaceTable: {
        Races: [{
          Results: [
            { position: "1", points: "25", Driver: { familyName: "Verstappen" }, Constructor: { name: "Red Bull" }, status: "Finished" }
          ]
        }]
      }
    }
  },
  [STORAGE_KEYS.LAST_QUALY]: {
    MRData: {
      RaceTable: {
        Races: [{
          QualifyingResults: [
            { position: "1", Driver: { familyName: "Verstappen" } }
          ]
        }]
      }
    }
  },
  [STORAGE_KEYS.CONSTRUCTOR_STANDINGS]: {
    MRData: {
      StandingsTable: {
        StandingsLists: [{
          ConstructorStandings: [
            { position: "1", points: "600", wins: "15", Constructor: { name: "Red Bull" } },
            { position: "2", points: "520", wins: "5", Constructor: { name: "McLaren" } }
          ]
        }]
      }
    }
  }
};

let isApiDown = false;
let lastFailureTime = 0;
const RECOVERY_TIME = 5 * 60 * 1000; // 5 minutes

async function fetchWithCache<T>(url: string, cacheKey: string): Promise<{ data: T; lastUpdated: number; isCached?: boolean }> {
  const cached = safeGet<CacheItem<T> | null>(cacheKey, null);
  
  // If we know the API is down, don't even try unless recovery time has passed
  if (isApiDown && Date.now() - lastFailureTime < RECOVERY_TIME) {
    if (cached) {
      return { data: cached.data, lastUpdated: cached.timestamp, isCached: true };
    }
    const fallbackData = MOCK_FALLBACKS[cacheKey] || MOCK_FALLBACKS[STORAGE_KEYS.SCHEDULE];
    return { data: fallbackData as T, lastUpdated: Date.now(), isCached: true };
  }

  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return { data: cached.data, lastUpdated: cached.timestamp, isCached: true };
  }

  try {
    const data = await cachedFetch<T>(url);
    const timestamp = Date.now();
    safeSet(cacheKey, { data, timestamp });
    
    // Reset circuit breaker on success
    isApiDown = false;
    
    return { data, lastUpdated: timestamp, isCached: false };
  } catch (error) {
    // Mark API as down
    isApiDown = true;
    lastFailureTime = Date.now();
    
    // Log once per failure period
    console.warn(`[Ergast Service] API unreachable. Switching to offline/mock mode for 5 minutes.`);
    
    // If we have any cached data (even expired), use it
    if (cached) {
      return { data: cached.data, lastUpdated: cached.timestamp, isCached: true };
    }
    
    // Final fallback to hardcoded mock data
    const fallbackData = MOCK_FALLBACKS[cacheKey] || MOCK_FALLBACKS[STORAGE_KEYS.SCHEDULE];
    return { 
      data: fallbackData as T, 
      lastUpdated: Date.now(),
      isCached: true
    };
  }
}

const BASE_URL = "/api/ergast";

export const ergastService = {
  getSchedule: () => 
    fetchWithCache(`${BASE_URL}/current.json`, STORAGE_KEYS.SCHEDULE),
  
  getDriverStandings: (round?: string) => 
    fetchWithCache(`${BASE_URL}/current/${round ? round + '/' : ''}driverStandings.json`, STORAGE_KEYS.DRIVER_STANDINGS + (round ? `_${round}` : "")),
  
  getLastResults: () => 
    fetchWithCache(`${BASE_URL}/current/last/results.json`, STORAGE_KEYS.LAST_RESULTS),
  
  getLastQualifying: () => 
    fetchWithCache(`${BASE_URL}/current/last/qualifying.json`, STORAGE_KEYS.LAST_QUALY),
  
  getConstructorStandings: (round?: string) => 
    fetchWithCache(`${BASE_URL}/current/${round ? round + '/' : ''}constructorStandings.json`, STORAGE_KEYS.CONSTRUCTOR_STANDINGS + (round ? `_${round}` : "")),
};
