export type RaceState = 'PRE_RACE' | 'QUALIFYING' | 'RACE' | 'POST_RACE' | 'OFF_SEASON';

export function getRaceWeekendState(nextRaceDate: string, nextRaceTime: string = "13:00:00Z"): RaceState {
  const now = new Date();
  const raceDate = new Date(`${nextRaceDate}T${nextRaceTime}`);
  
  // Off-season check (Dec, Jan, Feb)
  const month = now.getMonth();
  if (month === 11 || month === 0 || month === 1) {
    return 'OFF_SEASON';
  }

  const diffTime = raceDate.getTime() - now.getTime();
  const diffDays = diffTime / (1000 * 60 * 60 * 24);

  // Sunday night - Monday morning (within 12 hours after race)
  if (diffTime < 0 && diffTime > -12 * 60 * 60 * 1000) {
    return 'POST_RACE';
  }

  // Sunday (Race Day)
  if (diffDays >= 0 && diffDays <= 1) {
    return 'RACE';
  }

  // Friday - Saturday (Qualifying/Practice)
  if (diffDays > 1 && diffDays <= 3) {
    return 'QUALIFYING';
  }

  // Monday - Thursday
  if (diffDays > 3 && diffDays <= 7) {
    return 'PRE_RACE';
  }

  // Default to PRE_RACE if we're in a race week but far out
  return 'PRE_RACE';
}
