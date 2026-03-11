import { Circuit } from "../types";
import { safeGet, safeSet } from "../utils/storage";
import { STORAGE_KEYS } from "../constants/storageKeys";

export interface WeatherCondition {
  label: string;
  emoji: string;
  impact: string;
  tyre: string;
  strategy: string;
  color: string;
}

export const getWeatherCondition = (code: number): WeatherCondition => {
  // WMO Weather interpretation codes (https://open-meteo.com/en/docs)
  if (code === 0) return {
    label: "Clear Sky",
    emoji: "☀️",
    impact: "Maximum track grip. High track temperatures expected.",
    tyre: "Slicks (Soft/Medium/Hard)",
    strategy: "Standard strategy. Focus on thermal degradation.",
    color: "#FBBF24"
  };
  if (code >= 1 && code <= 3) return {
    label: "Partly Cloudy",
    emoji: "⛅",
    impact: "Stable conditions. Track temp may fluctuate with cloud cover.",
    tyre: "Slicks (Soft/Medium/Hard)",
    strategy: "Standard strategy. Monitor track temp changes.",
    color: "#94A3B8"
  };
  if (code === 45 || code === 48) return {
    label: "Foggy",
    emoji: "🌫️",
    impact: "Low visibility. Potential for sessions to be delayed.",
    tyre: "Slicks (Soft/Medium/Hard)",
    strategy: "Be ready for red flags or safety cars.",
    color: "#64748B"
  };
  if (code >= 51 && code <= 55) return {
    label: "Drizzle",
    emoji: "🌦️",
    impact: "Greasy surface. Low grip, especially off-line.",
    tyre: "Slicks or Intermediates",
    strategy: "The 'Crossover' point is near. Monitor lap times closely.",
    color: "#60A5FA"
  };
  if (code >= 61 && code <= 65) return {
    label: "Rain",
    emoji: "🌧️",
    impact: "Wet track. High risk of aquaplaning in heavy sections.",
    tyre: "Intermediates or Full Wets",
    strategy: "Focus on visibility and staying on track. Pit window is fluid.",
    color: "#3B82F6"
  };
  if (code >= 71 && code <= 77) return {
    label: "Snow",
    emoji: "❄️",
    impact: "Freezing conditions. Unlikely for F1, but would stop the race.",
    tyre: "Full Wets (Hypothetical)",
    strategy: "Race likely suspended.",
    color: "#E2E8F0"
  };
  if (code >= 80 && code <= 82) return {
    label: "Rain Showers",
    emoji: "🌦️",
    impact: "Intermittent wet patches. Rapidly changing grip levels.",
    tyre: "Intermediates",
    strategy: "Reactive strategy. Stay out as long as possible on slicks.",
    color: "#2563EB"
  };
  if (code >= 95) return {
    label: "Thunderstorm",
    emoji: "⛈️",
    impact: "Dangerous conditions. High risk of Red Flag.",
    tyre: "Full Wets",
    strategy: "Safety first. Expect long delays or race suspension.",
    color: "#1E3A8A"
  };

  return {
    label: "Unknown",
    emoji: "❓",
    impact: "Unpredictable conditions.",
    tyre: "Monitor conditions",
    strategy: "Stay flexible.",
    color: "#94A3B8"
  };
};

export interface HourlyForecast {
  time: string;
  temp: number;
  condition: WeatherCondition;
  rainProb: number;
  windSpeed: number;
}

export interface DailyForecast {
  date: string;
  minTemp: number;
  maxTemp: number;
  condition: WeatherCondition;
  rainProb: number;
}

export interface RaceWeekendWeather {
  current: {
    temp: number;
    condition: WeatherCondition;
    trackTemp: number;
  };
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  isWetWeekend: boolean;
}

export async function fetchRaceWeekendWeather(
  circuit: Circuit,
  raceDate: string // YYYY-MM-DD
): Promise<RaceWeekendWeather | null> {
  const cacheKey = `${STORAGE_KEYS.WEATHER_PREFIX}${circuit.id}_${raceDate}`;
  const cached = safeGet<{ data: RaceWeekendWeather, expiry: number } | null>(cacheKey, null);
  
  if (cached && Date.now() < cached.expiry) {
    return cached.data;
  }

  try {
    const { lat, lon } = circuit.coordinates;
    const url = `/api/weather?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,weathercode,precipitation_probability,windspeed_10m&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&start_date=${raceDate}&end_date=${raceDate}`;
    
    const response = await fetch(url);
    const data = await response.json();

    if (!data.hourly) return null;

    const hourly: HourlyForecast[] = data.hourly.time.map((time: string, i: number) => ({
      time: time,
      temp: data.hourly.temperature_2m[i],
      condition: getWeatherCondition(data.hourly.weathercode[i]),
      rainProb: data.hourly.precipitation_probability[i],
      windSpeed: data.hourly.windspeed_10m[i]
    }));

    const daily: DailyForecast[] = data.daily.time.map((date: string, i: number) => ({
      date: date,
      minTemp: data.daily.temperature_2m_min[i],
      maxTemp: data.daily.temperature_2m_max[i],
      condition: getWeatherCondition(data.daily.weathercode[i]),
      rainProb: data.daily.precipitation_probability_max[i]
    }));

    const currentHour = new Date().getHours();
    const currentData = hourly[currentHour] || hourly[0];

    const weatherResult: RaceWeekendWeather = {
      current: {
        temp: currentData.temp,
        condition: currentData.condition,
        trackTemp: Math.round(currentData.temp * 1.4) // Rough estimation
      },
      hourly,
      daily,
      isWetWeekend: daily.some(d => d.rainProb > 40)
    };

    // Cache for 3 hours
    safeSet(cacheKey, {
      data: weatherResult,
      expiry: Date.now() + 3 * 60 * 60 * 1000
    });

    return weatherResult;
  } catch (error) {
    console.error("Failed to fetch weather:", error);
    return null;
  }
}

export function scoreWeatherPrediction(prediction: string, actualWmoCode: number): boolean {
  const condition = getWeatherCondition(actualWmoCode);
  
  if (prediction === "Dry") {
    return actualWmoCode <= 3; // Clear, mainly clear, partly cloudy
  }
  
  if (prediction === "Mixed/Showers") {
    return (actualWmoCode >= 51 && actualWmoCode <= 67) || (actualWmoCode >= 80 && actualWmoCode <= 82);
  }
  
  if (prediction === "Full Wet") {
    return actualWmoCode >= 71 || actualWmoCode === 65 || actualWmoCode === 67 || actualWmoCode === 82;
  }
  
  return false;
}
