import { useState, useEffect } from "react";
import {
  UserStats,
  UserPrediction,
  RaceResult,
  DOTDState,
  DOTDVote,
  TeamPerformance,
  BingoCard,
  BingoHistory,
  SillySeasonVote,
  SillySeasonStats,
  RumourStatus,
  ArchiveBrief,
  H2HChallenge,
  H2HRecord,
} from "../types";
import { INITIAL_TEAM_PERFORMANCE } from "../data/teams";
import { SEED_RUMOURS } from "../data/sillySeason";
import { LEGENDS_ARCHIVES } from "../data/legendsArchive";

import { STORAGE_KEYS } from "../constants/storageKeys";
import { safeGet, safeSet } from "../utils/storage";
import {
  clearFavoriteDriver,
  setFavoriteDriver,
} from "../utils/favoriteDriver";

const STORAGE_KEY = STORAGE_KEYS.USER_STATS;
const TEAM_PERFORMANCE_KEY = STORAGE_KEYS.TEAM_PERFORMANCE;

const INITIAL_STATS: UserStats = {
  totalPoints: 0,
  streak: 0,
  history: [],
  predictions: [],
  dotdVotes: {},
  lockedAnswers: {},
  scoredRaces: [],
  settings: {
    notificationsEnabled: false,
    hasPromptedNotifications: false,
  },
  hasCompletedOnboarding: false,
  schoolProgress: {
    completedLessonIds: [],
    quizResults: {},
    savedLessonIds: [],
    knowledgeXP: 0,
    learningStreak: 0,
  },
  bingoXP: 0,
  bingoHistory: {},
  sillySeasonVotes: {},
  sillySeasonStats: {
    totalVotes: 0,
    correctVotes: 0,
    xpEarned: 0,
    bestCall: null,
    contrarian: 0,
  },
};

export function usePaddockStore(): {
  stats: UserStats;
  teamPerformance: Record<string, TeamPerformance>;
  savePredictions: (predictions: UserPrediction[]) => void;
  completeRace: (points: number, raceName: string) => void;
  addBonusXP: (amount: number) => void;
  saveDOTDPrediction: (raceId: string, driverId: string) => void;
  saveLiveDOTDVote: (raceId: string, vote: DOTDVote) => void;
  saveUnsungHeroVote: (raceId: string, driverId: string) => void;
  lockCorrectAnswers: (raceId: string, answers: Record<string, string>) => void;
  markRaceAsScored: (
    raceId: string,
    points: number,
    raceName: string,
  ) => ArchiveBrief[];
  updateNotificationSettings: (enabled: boolean) => void;
  markNotificationPrompted: () => void;
  completeOnboarding: (teamId: string) => void;
  saveDriverCard: (url: string) => void;
  updateFavoriteTeam: (teamId: string) => void;
  updateFavoriteDriver: (driverId: string | null) => void;
  updateTeamPerformanceFromResults: (
    raceId: string,
    raceName: string,
    results: any[],
  ) => void;
  unlockCircuit: (circuitId: string) => void;
  completeLesson: (lessonId: string, quizCorrect: boolean, xp: number) => void;
  saveLesson: (lessonId: string) => void;
  unsaveLesson: (lessonId: string) => void;
  setLastLessonShownDate: (date: string) => void;
  saveBingoCard: (raceRound: string, card: BingoCard) => void;
  markBingoCell: (
    raceRound: string,
    row: number,
    col: number,
    xp: number,
    isLine: boolean,
    isFullHouse: boolean,
    lineId?: string,
  ) => void;
  saveRumourVote: (
    rumourId: string,
    vote: "true" | "false" | "tooEarly",
  ) => void;
  resolveRumour: (
    rumourId: string,
    status: RumourStatus,
    resolution: string,
    resolutionDate: string,
  ) => void;
  updateArchiveProgress: (
    archiveId: string,
    cardsRead: number,
    completed?: boolean,
    rating?: number,
  ) => void;
  checkArchiveUnlocks: () => ArchiveBrief[];
  updateH2HRecord: (result: "win" | "draw" | "loss") => void;
  syncH2HPredictions: (
    raceRound: number,
    predictions: UserPrediction[],
  ) => void;
} {
  const [stats, setStats] = useState<UserStats>(() => {
    const parsed = safeGet<UserStats>(STORAGE_KEY, INITIAL_STATS);
    // Ensure new fields exist
    if (!parsed.dotdVotes) parsed.dotdVotes = {};
    if (!parsed.lockedAnswers) parsed.lockedAnswers = {};
    if (!parsed.scoredRaces) parsed.scoredRaces = [];
    if (!parsed.teamStatsProcessedRaces) parsed.teamStatsProcessedRaces = [];
    if (!parsed.viewedCircuits) parsed.viewedCircuits = [];
    if (!parsed.schoolProgress) {
      parsed.schoolProgress = {
        completedLessonIds: [],
        quizResults: {},
        savedLessonIds: [],
        knowledgeXP: 0,
        learningStreak: 0,
      };
    }
    if (!parsed.settings)
      parsed.settings = {
        notificationsEnabled: false,
        hasPromptedNotifications: false,
      };
    if (!parsed.driverCardUrl) parsed.driverCardUrl = undefined;
    if (!parsed.lastRegenerationTimestamp) parsed.lastRegenerationTimestamp = 0;
    if (!parsed.bingoXP) parsed.bingoXP = 0;
    if (!parsed.bingoHistory) parsed.bingoHistory = {};
    if (!parsed.sillySeasonVotes) parsed.sillySeasonVotes = {};
    if (!parsed.sillySeasonStats) {
      parsed.sillySeasonStats = {
        totalVotes: 0,
        correctVotes: 0,
        xpEarned: 0,
        bestCall: null,
        contrarian: 0,
      };
    }
    if (!parsed.archiveProgress) parsed.archiveProgress = {};
    if (parsed.accuracyPct === undefined) parsed.accuracyPct = 0;

    // Ensure userId exists
    if (!parsed.userId) {
      parsed.userId = "user_" + Math.random().toString(36).substr(2, 9);
    }

    // Ensure H2H record exists
    if (!parsed.h2hRecord) {
      parsed.h2hRecord = { wins: 0, draws: 0, losses: 0 };
    }

    return parsed;
  });

  const [teamPerformance, setTeamPerformance] = useState<
    Record<string, TeamPerformance>
  >(() => {
    return safeGet<Record<string, TeamPerformance>>(
      TEAM_PERFORMANCE_KEY,
      INITIAL_TEAM_PERFORMANCE,
    );
  });

  useEffect(() => {
    safeSet(STORAGE_KEY, stats);
  }, [stats]);

  useEffect(() => {
    safeSet(TEAM_PERFORMANCE_KEY, teamPerformance);
  }, [teamPerformance]);

  useEffect(() => {
    checkArchiveUnlocks();
  }, []);

  const savePredictions = (predictions: UserPrediction[]) => {
    setStats((prev) => ({ ...prev, predictions }));
  };

  const completeRace = (points: number, raceName: string) => {
    const newResult: RaceResult = {
      raceId: Date.now().toString(),
      raceName,
      points,
      date: new Date().toISOString().split("T")[0],
      predictions: stats.predictions,
    };

    setStats((prev) => ({
      ...prev,
      totalPoints: prev.totalPoints + points,
      streak: points > 0 ? prev.streak + 1 : 0,
      history: [newResult, ...prev.history],
      predictions: [], // Reset for next race
    }));
  };

  const addBonusXP = (xp: number) => {
    setStats((prev) => ({ ...prev, totalPoints: prev.totalPoints + xp }));
  };

  const saveDOTDPrediction = (raceId: string, driverId: string) => {
    setStats((prev) => {
      const dotdVotes = { ...prev.dotdVotes };
      if (!dotdVotes[raceId]) {
        dotdVotes[raceId] = {
          prediction: null,
          liveVote: null,
          unsungHeroVote: null,
        };
      }
      dotdVotes[raceId].prediction = driverId;
      return { ...prev, dotdVotes };
    });
  };

  const saveLiveDOTDVote = (raceId: string, vote: DOTDVote) => {
    setStats((prev) => {
      const dotdVotes = { ...prev.dotdVotes };
      if (!dotdVotes[raceId]) {
        dotdVotes[raceId] = {
          prediction: null,
          liveVote: null,
          unsungHeroVote: null,
        };
      }
      dotdVotes[raceId].liveVote = vote;
      return { ...prev, dotdVotes };
    });
  };

  const saveUnsungHeroVote = (raceId: string, driverId: string) => {
    setStats((prev) => {
      const dotdVotes = { ...prev.dotdVotes };
      if (!dotdVotes[raceId]) {
        dotdVotes[raceId] = {
          prediction: null,
          liveVote: null,
          unsungHeroVote: null,
        };
      }
      dotdVotes[raceId].unsungHeroVote = driverId;
      return { ...prev, dotdVotes };
    });
  };

  const lockCorrectAnswers = (
    raceId: string,
    answers: Record<string, string>,
  ) => {
    setStats((prev) => ({
      ...prev,
      lockedAnswers: { ...prev.lockedAnswers, [raceId]: answers },
    }));
  };

  const markRaceAsScored = (
    raceId: string,
    points: number,
    raceName: string,
  ) => {
    if (stats.scoredRaces?.includes(raceId)) return;

    // Paddy Agreement Logic
    const sentiment = safeGet<string | null>(
      `${STORAGE_KEYS.PADDY_SENTIMENT_PREFIX}${raceId}`,
      null,
    );
    if (sentiment && points > 0) {
      const agreements = safeGet(STORAGE_KEYS.PADDY_AGREEMENTS, {
        agreed: 0,
        proved_wrong: 0,
      });
      if (sentiment === "POSITIVE") {
        agreements.agreed += 1;
      } else if (sentiment === "SKEPTICAL") {
        agreements.proved_wrong += 1;
      }
      safeSet(STORAGE_KEYS.PADDY_AGREEMENTS, agreements);
    }

    const newResult: RaceResult = {
      raceId,
      raceName,
      points,
      date: new Date().toISOString().split("T")[0],
      predictions: stats.predictions,
    };

    setStats((prev) => {
      const newAccuracy = calculateAccuracy(prev.history);
      const updatedStats = {
        ...prev,
        totalPoints: prev.totalPoints + points,
        streak: points > 0 ? prev.streak + 1 : 0,
        history: [newResult, ...prev.history],
        predictions: [],
        scoredRaces: [...(prev.scoredRaces || []), raceId],
        accuracyPct: newAccuracy,
      };
      return updatedStats;
    });

    return checkArchiveUnlocks();
  };

  const calculateAccuracy = (history: RaceResult[]) => {
    if (!history || history.length === 0) return 0;
    // Simple accuracy calculation: points earned / max possible points (50 per race)
    const totalPoints = history.reduce((sum, r) => sum + r.points, 0);
    const maxPoints = history.length * 50;
    return Math.round((totalPoints / maxPoints) * 100);
  };

  const updateArchiveProgress = (
    archiveId: string,
    cardsRead: number,
    completed: boolean = false,
    rating?: number,
  ) => {
    setStats((prev) => {
      const archiveProgress = { ...(prev.archiveProgress || {}) };
      const current = archiveProgress[archiveId] || {
        unlocked: true,
        unlockedAt: new Date().toISOString(),
        cardsRead: 0,
        completed: false,
        completedAt: null,
      };

      archiveProgress[archiveId] = {
        ...current,
        cardsRead: Math.max(current.cardsRead, cardsRead),
        completed: completed || current.completed,
        completedAt:
          completed && !current.completed
            ? new Date().toISOString()
            : current.completedAt,
        rating: rating !== undefined ? rating : current.rating,
      };

      return { ...prev, archiveProgress };
    });
  };

  const checkArchiveUnlocks = () => {
    const userAccuracy = stats.accuracyPct || 0;
    const progress = { ...(stats.archiveProgress || {}) };
    let hasNewUnlocks = false;
    const newUnlocks: ArchiveBrief[] = [];

    LEGENDS_ARCHIVES.forEach((archive) => {
      // Skip already unlocked
      if (progress[archive.id]?.unlocked) return;

      // Check free archives
      if (archive.unlockRequirement.type === "free") {
        progress[archive.id] = {
          unlocked: true,
          unlockedAt: new Date().toISOString(),
          cardsRead: 0,
          completed: false,
          completedAt: null,
        };
        hasNewUnlocks = true;
        return;
      }

      // Check accuracy threshold
      if (
        archive.unlockRequirement.type === "accuracy" &&
        userAccuracy >= archive.unlockRequirement.threshold
      ) {
        progress[archive.id] = {
          unlocked: true,
          unlockedAt: new Date().toISOString(),
          cardsRead: 0,
          completed: false,
          completedAt: null,
        };
        hasNewUnlocks = true;
        newUnlocks.push(archive);
      }
    });

    if (hasNewUnlocks) {
      setStats((prev) => ({ ...prev, archiveProgress: progress }));
    }

    return newUnlocks;
  };

  const updateH2HRecord = (result: "win" | "draw" | "loss") => {
    setStats((prev) => {
      const record = {
        ...(prev.h2hRecord || { wins: 0, draws: 0, losses: 0 }),
      };
      if (result === "win") record.wins++;
      else if (result === "draw") record.draws++;
      else record.losses++;
      return { ...prev, h2hRecord: record };
    });
  };

  const syncH2HPredictions = (
    raceRound: number,
    predictions: UserPrediction[],
  ) => {
    // Update predictions in any active H2H challenges for this round
    const created = safeGet<H2HChallenge[]>(STORAGE_KEYS.H2H_CREATED, []);
    const joined = safeGet<H2HChallenge[]>(STORAGE_KEYS.H2H_JOINED, []);

    let changed = false;

    const updatedCreated = created.map((c: H2HChallenge) => {
      if (
        c.raceRound === raceRound &&
        c.status !== "completed" &&
        c.challenger.userId === stats.userId
      ) {
        c.challenger.predictions = predictions;
        changed = true;
      }
      return c;
    });

    const updatedJoined = joined.map((c: H2HChallenge) => {
      if (c.raceRound === raceRound && c.status !== "completed") {
        if (c.challenger.userId === stats.userId) {
          c.challenger.predictions = predictions;
          changed = true;
        } else if (c.opponent.userId === stats.userId) {
          c.opponent.predictions = predictions;
          changed = true;
        }
      }
      return c;
    });

    if (changed) {
      safeSet(STORAGE_KEYS.H2H_CREATED, updatedCreated);
      safeSet(STORAGE_KEYS.H2H_JOINED, updatedJoined);
    }
  };

  const updateNotificationSettings = (enabled: boolean) => {
    setStats((prev) => ({
      ...prev,
      settings: { ...prev.settings!, notificationsEnabled: enabled },
    }));
  };

  const markNotificationPrompted = () => {
    setStats((prev) => ({
      ...prev,
      settings: { ...prev.settings!, hasPromptedNotifications: true },
    }));
  };

  const completeOnboarding = (teamId: string) => {
    setStats((prev) => ({
      ...prev,
      favoriteTeam: teamId,
      hasCompletedOnboarding: true,
    }));
  };

  const saveDriverCard = (url: string) => {
    safeSet(STORAGE_KEYS.DRIVER_CARD, url);
    setStats((prev) => ({
      ...prev,
      driverCardUrl: url,
      lastRegenerationTimestamp: Date.now(),
    }));
  };

  const updateFavoriteTeam = (teamId: string) => {
    setStats((prev) => ({
      ...prev,
      favoriteTeam: teamId,
    }));
  };

  const updateFavoriteDriver = (driverId: string | null) => {
    setStats((prev) =>
      driverId ? setFavoriteDriver(prev, driverId) : clearFavoriteDriver(prev),
    );
  };

  const updateTeamPerformanceFromResults = (
    raceId: string,
    raceName: string,
    results: any[],
  ) => {
    if (stats.teamStatsProcessedRaces?.includes(raceId)) return;

    setTeamPerformance((prev) => {
      const next = { ...prev };
      results.forEach((res) => {
        const teamId = res.Constructor.constructorId;
        // Map Ergast IDs to our IDs if necessary
        const mappedId =
          teamId === "red_bull"
            ? "redbull"
            : teamId === "aston_martin"
              ? "astonmartin"
              : teamId === "sauber"
                ? "audi" // Sauber -> Audi for 2026
                : teamId === "haas"
                  ? "haas"
                  : teamId === "williams"
                    ? "williams"
                    : teamId === "alpine"
                      ? "alpine"
                      : teamId === "mclaren"
                        ? "mclaren"
                        : teamId === "ferrari"
                          ? "ferrari"
                          : teamId === "mercedes"
                            ? "mercedes"
                            : teamId === "rb"
                              ? "rb"
                              : teamId;

        if (next[mappedId]) {
          const s26 = next[mappedId].seasons[2026];
          const points = parseFloat(res.points);
          const pos = parseInt(res.position);

          s26.totalPoints += points;
          s26.raceByRace.push(points);

          // Wins, Podiums, Poles
          if (pos === 1) s26.wins++;
          if (pos <= 3) s26.podiums++;
          if (res.grid === "1") s26.poles++;

          // DNFs and Reliability
          if (res.status !== "Finished" && !res.status.includes("Lap")) {
            s26.dnfs++;
            s26.reliabilityScore = Math.max(0, s26.reliabilityScore - 3);
          }

          // Avg Finish
          const totalRaces = s26.raceByRace.length;
          s26.avgFinishPosition =
            (s26.avgFinishPosition * (totalRaces - 1) + pos) / totalRaces;

          // Best Race
          if (
            !s26.bestRace ||
            points >
              prev[mappedId].seasons[2026].raceByRace.reduce(
                (a, b) => Math.max(a, b),
                0,
              )
          ) {
            s26.bestRace = raceName;
          }

          next[mappedId].lastUpdated = new Date().toLocaleString();
        }
      });
      return next;
    });

    setStats((prev) => ({
      ...prev,
      teamStatsProcessedRaces: [
        ...(prev.teamStatsProcessedRaces || []),
        raceId,
      ],
    }));
  };

  const unlockCircuit = (circuitId: string) => {
    if (stats.viewedCircuits?.includes(circuitId)) return;
    setStats((prev) => ({
      ...prev,
      viewedCircuits: [...(prev.viewedCircuits || []), circuitId],
    }));
  };

  const completeLesson = (
    lessonId: string,
    quizCorrect: boolean,
    xp: number,
  ) => {
    setStats((prev) => {
      const progress = prev.schoolProgress || {
        completedLessonIds: [],
        quizResults: {},
        savedLessonIds: [],
        knowledgeXP: 0,
        learningStreak: 0,
      };

      const isFirstTime = !progress.completedLessonIds.includes(lessonId);
      const newCompleted = isFirstTime
        ? [...progress.completedLessonIds, lessonId]
        : progress.completedLessonIds;

      const today = new Date().toISOString().split("T")[0];
      const lastActivity = progress.lastActivityDate;
      let newStreak = progress.learningStreak;

      if (lastActivity !== today) {
        if (lastActivity) {
          const lastDate = new Date(lastActivity);
          const diff =
            (new Date(today).getTime() - lastDate.getTime()) /
            (1000 * 60 * 60 * 24);
          if (diff === 1) {
            newStreak += 1;
          } else if (diff > 1) {
            newStreak = 1;
          }
        } else {
          newStreak = 1;
        }
      }

      return {
        ...prev,
        schoolProgress: {
          ...progress,
          completedLessonIds: newCompleted,
          quizResults: { ...progress.quizResults, [lessonId]: quizCorrect },
          knowledgeXP: progress.knowledgeXP + (isFirstTime ? xp : 0),
          learningStreak: newStreak,
          lastActivityDate: today,
        },
      };
    });
  };

  const saveLesson = (lessonId: string) => {
    setStats((prev) => ({
      ...prev,
      schoolProgress: {
        ...prev.schoolProgress!,
        savedLessonIds: [
          ...(prev.schoolProgress?.savedLessonIds || []),
          lessonId,
        ],
      },
    }));
  };

  const unsaveLesson = (lessonId: string) => {
    setStats((prev) => ({
      ...prev,
      schoolProgress: {
        ...prev.schoolProgress!,
        savedLessonIds: (prev.schoolProgress?.savedLessonIds || []).filter(
          (id) => id !== lessonId,
        ),
      },
    }));
  };

  const setLastLessonShownDate = (date: string) => {
    setStats((prev) => ({
      ...prev,
      schoolProgress: {
        ...prev.schoolProgress!,
        lastLessonShownDate: date,
      },
    }));
  };

  const saveBingoCard = (raceRound: string, card: BingoCard) => {
    setStats((prev) => ({
      ...prev,
      bingoHistory: {
        ...(prev.bingoHistory || {}),
        [raceRound]: card,
      },
    }));
  };

  const markBingoCell = (
    raceRound: string,
    row: number,
    col: number,
    xp: number,
    isLine: boolean,
    isFullHouse: boolean,
    lineId?: string,
  ) => {
    setStats((prev) => {
      const history = { ...(prev.bingoHistory || {}) };
      const card = history[raceRound];
      if (!card) return prev;

      const newMarked = [...card.marked.map((r) => [...r])];
      newMarked[row][col] = true;

      const newLines = [...card.linesCompleted];
      if (lineId && !newLines.includes(lineId)) {
        newLines.push(lineId);
      }

      const updatedCard: BingoCard = {
        ...card,
        marked: newMarked,
        linesCompleted: newLines,
        fullHouse: isFullHouse,
      };

      const totalXP = xp + (isLine ? 25 : 0) + (isFullHouse ? 100 : 0);

      return {
        ...prev,
        totalPoints: prev.totalPoints + totalXP,
        bingoXP: (prev.bingoXP || 0) + totalXP,
        bingoHistory: {
          ...history,
          [raceRound]: updatedCard,
        },
      };
    });
  };

  const saveRumourVote = (
    rumourId: string,
    vote: "true" | "false" | "tooEarly",
  ) => {
    setStats((prev) => {
      const votes = { ...(prev.sillySeasonVotes || {}) };
      if (votes[rumourId]) return prev; // Already voted

      votes[rumourId] = {
        vote,
        votedAt: new Date().toISOString(),
        scored: false,
        xpEarned: 0,
      };

      const stats = {
        ...(prev.sillySeasonStats || INITIAL_STATS.sillySeasonStats!),
      };
      stats.totalVotes += 1;

      return {
        ...prev,
        sillySeasonVotes: votes,
        sillySeasonStats: stats,
      };
    });
  };

  const resolveRumour = (
    rumourId: string,
    status: RumourStatus,
    resolution: string,
    resolutionDate: string,
  ) => {
    // This would typically update a central database, but for MVP we update local rumours
    const rumours = safeGet<any[]>(
      STORAGE_KEYS.SILLY_SEASON_RUMOURS,
      SEED_RUMOURS,
    );

    const rumourIndex = rumours.findIndex((r: any) => r.id === rumourId);
    if (rumourIndex === -1) return;

    rumours[rumourIndex].status = status;
    rumours[rumourIndex].resolution = resolution;
    rumours[rumourIndex].resolutionDate = resolutionDate;

    safeSet(STORAGE_KEYS.SILLY_SEASON_RUMOURS, rumours);

    // Score the vote if user voted
    setStats((prev) => {
      const votes = { ...(prev.sillySeasonVotes || {}) };
      const userVote = votes[rumourId];
      if (!userVote || userVote.scored) return prev;

      const stats = {
        ...(prev.sillySeasonStats || INITIAL_STATS.sillySeasonStats!),
      };

      const isCorrect =
        (userVote.vote === "true" && status === "confirmed") ||
        (userVote.vote === "false" && status === "denied");

      const isTooEarlyCorrect =
        userVote.vote === "tooEarly" && status === "expired";

      let xpEarned = 0;
      if (isCorrect) {
        xpEarned = rumours[rumourIndex].xpReward;
        stats.correctVotes += 1;
        stats.xpEarned += xpEarned;

        // Contrarian check (simulated majority)
        const trueVotes = rumours[rumourIndex].communityVotes.true;
        const falseVotes = rumours[rumourIndex].communityVotes.false;
        const total = trueVotes + falseVotes;
        const majority = trueVotes > falseVotes ? "true" : "false";

        if (userVote.vote !== majority && total > 0) {
          stats.contrarian += 1;
        }
      } else if (isTooEarlyCorrect) {
        xpEarned = 5;
        stats.xpEarned += xpEarned;
      }

      userVote.scored = true;
      userVote.xpEarned = xpEarned;

      return {
        ...prev,
        totalPoints: prev.totalPoints + xpEarned,
        sillySeasonVotes: votes,
        sillySeasonStats: stats,
      };
    });
  };

  return {
    stats,
    teamPerformance,
    savePredictions,
    completeRace,
    addBonusXP,
    saveDOTDPrediction,
    saveLiveDOTDVote,
    saveUnsungHeroVote,
    lockCorrectAnswers,
    markRaceAsScored,
    updateNotificationSettings,
    markNotificationPrompted,
    completeOnboarding,
    saveDriverCard,
    updateFavoriteTeam,
    updateFavoriteDriver,
    updateTeamPerformanceFromResults,
    unlockCircuit,
    completeLesson,
    saveLesson,
    unsaveLesson,
    setLastLessonShownDate,
    saveBingoCard,
    markBingoCell,
    saveRumourVote,
    resolveRumour,
    updateArchiveProgress,
    checkArchiveUnlocks,
    updateH2HRecord,
    syncH2HPredictions,
  };
}
