import { ErgastDriverStanding, UserStats } from "../types";

export interface FavoriteDriverSummary {
  driverId: string;
  fullName: string;
  teamName: string;
  position: string;
  points: string;
}

export function setFavoriteDriver(
  stats: UserStats,
  driverId: string,
): UserStats {
  return {
    ...stats,
    favoriteDriverId: driverId,
  };
}

export function clearFavoriteDriver(stats: UserStats): UserStats {
  const { favoriteDriverId: _favoriteDriverId, ...rest } = stats;
  return rest;
}

export function getFavoriteDriverSummary(
  standings: ErgastDriverStanding[] | null | undefined,
  favoriteDriverId: string | null | undefined,
): FavoriteDriverSummary | null {
  if (!standings || !favoriteDriverId) return null;

  const standing = standings.find(
    (driver) => driver.Driver.driverId === favoriteDriverId,
  );
  if (!standing) return null;

  return {
    driverId: standing.Driver.driverId,
    fullName:
      `${standing.Driver.givenName} ${standing.Driver.familyName}`.trim(),
    teamName: standing.Constructors?.[0]?.name || "Unknown team",
    position: standing.position,
    points: standing.points,
  };
}
