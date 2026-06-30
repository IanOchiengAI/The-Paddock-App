import assert from "node:assert/strict";
import test from "node:test";

import { STORAGE_KEYS } from "../constants/storageKeys";
import { UserStats, ErgastDriverStanding } from "../types";
import { safeGet, safeSet } from "./storage";
import {
  clearFavoriteDriver,
  getFavoriteDriverSummary,
  setFavoriteDriver,
} from "./favoriteDriver";

const baseStats = (): UserStats => ({
  totalPoints: 42,
  streak: 3,
  history: [],
  predictions: [],
  favoriteTeam: "mclaren",
  userId: "user_test",
});

const driver = (
  driverId: string,
  givenName: string,
  familyName: string,
  constructorName: string,
  position: string,
  points: string,
): ErgastDriverStanding => ({
  position,
  positionText: position,
  points,
  wins: "0",
  Driver: {
    driverId,
    permanentNumber: "4",
    code: familyName.slice(0, 3).toUpperCase(),
    url: "",
    givenName,
    familyName,
    dateOfBirth: "1999-01-01",
    nationality: "British",
  },
  Constructors: [
    {
      constructorId: constructorName.toLowerCase(),
      url: "",
      name: constructorName,
      nationality: "British",
    },
  ],
});

test("selects, persists, replaces, and removes one favourite driver without touching other stats", () => {
  const storage: Record<string, string> = {};
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => storage[key] ?? null,
      setItem: (key: string, value: string) => {
        storage[key] = value;
      },
    },
  });

  const selected = setFavoriteDriver(baseStats(), "norris");
  assert.equal(selected.favoriteDriverId, "norris");
  assert.equal(selected.favoriteTeam, "mclaren");
  assert.equal(selected.totalPoints, 42);

  safeSet(STORAGE_KEYS.USER_STATS, selected);
  assert.equal(
    safeGet<UserStats>(STORAGE_KEYS.USER_STATS, baseStats()).favoriteDriverId,
    "norris",
  );

  const replaced = setFavoriteDriver(selected, "piastri");
  assert.equal(replaced.favoriteDriverId, "piastri");

  const removed = clearFavoriteDriver(replaced);
  assert.equal(removed.favoriteDriverId, undefined);
  assert.equal(removed.favoriteTeam, "mclaren");
  assert.equal(removed.totalPoints, 42);
});

test("maps the saved favourite id to distinct standings values for display", () => {
  const standings = [
    driver("norris", "Lando", "Norris", "McLaren", "1", "176"),
    driver("piastri", "Oscar", "Piastri", "McLaren", "2", "168"),
  ];

  const summary = getFavoriteDriverSummary(standings, "piastri");

  assert.deepEqual(summary, {
    driverId: "piastri",
    fullName: "Oscar Piastri",
    teamName: "McLaren",
    position: "2",
    points: "168",
  });
  assert.equal(getFavoriteDriverSummary(standings, undefined), null);
  assert.equal(getFavoriteDriverSummary(standings, "verstappen"), null);
});
