import React, { useState, useEffect, lazy, Suspense, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Home as HomeIcon,
  Target,
  Flag,
  User,
  Trophy,
  ChevronRight,
  Share2,
  Timer,
  Zap,
  Flame,
  CheckCircle2,
  XCircle,
  Lock,
  MessageSquare,
  Copy,
  ArrowUpCircle,
  MoveRight,
  Award,
  RotateCcw,
  BatteryCharging,
  Wind,
  Info,
  ChevronDown,
  BarChart3,
  ArrowLeft,
  Globe,
  BookOpen,
  GraduationCap,
  Sparkles,
  Gamepad2,
  TrendingUp,
  TrendingDown,
  Settings2,
  CloudRain,
  CloudLightning,
  Newspaper,
  Library,
  Swords,
} from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";
import { usePaddockStore } from "./hooks/usePaddockStore";
import { PaddyAvatar } from "./components/PaddyAvatar";
import { PaddyChat } from "./components/PaddyChat";
import { PaddyBriefing } from "./components/PaddyBriefing";
import { PaddyReaction } from "./components/PaddyReaction";
import { PaddyDebrief } from "./components/PaddyDebrief";
import {
  callPaddy,
  canCallPaddy,
  incrementPaddyCounter,
  getPaddyCallsRemaining,
  buildPaddyContext,
} from "./services/paddyService";
import {
  generateWeeklyQuestions,
  scorePredictions,
} from "./utils/predictionUtils";
import {
  PREDICTION_QUESTIONS as STATIC_PREDICTION_QUESTIONS,
  DRIVER_STANDINGS,
  MOCK_LEADERBOARD,
  DAILY_TRIVIA,
  F1_HISTORY_FACT,
  DRIVER_FORM_GUIDE,
  GLOSSARY,
  PU_STATS,
  F1_TEAMS,
  TEAM_TEMPLATES,
} from "./constants";

import { getRaceWeekendState, RaceState } from "./utils/raceState";
import { safeGet, safeSet } from "./utils/storage";
import { STORAGE_KEYS } from "./constants/storageKeys";
import { getFavoriteDriverSummary } from "./utils/favoriteDriver";

const isRaceWeekendFallback = true; // Temporary fallback until fully integrated
import { ergastService } from "./services/ergastService";
import * as notificationService from "./services/notificationService";
import { TyreStrategySimulator } from "./components/TyreStrategySimulator";
import { SimulationResult } from "./services/strategySimulator";
import {
  ErgastRace,
  ErgastDriverStanding,
  ErgastResult,
  PredictionQuestion,
  UserPrediction,
  DOTDVote,
  DOTDState,
  SeasonDOTD,
  UserStats,
  TeamPerformance,
  Circuit,
  Driver,
  Rumour,
} from "./types";
import { TeamPerformanceCard } from "./components/TeamPerformanceCard";
import { CircuitDNACard } from "./components/CircuitDNACard";
import { LessonCard } from "./components/LessonCard";
import { SchoolHub } from "./components/SchoolHub";
import { CIRCUITS } from "./data/circuits";
import { LESSONS, Lesson } from "./data/lessons";
import { SEED_RUMOURS } from "./data/sillySeason";
import { SillySeasonBoard } from "./components/SillySeasonBoard";
import { LegendArchiveScreen } from "./components/LegendArchiveScreen";
import { ArchiveUnlockModal } from "./components/ArchiveUnlockModal";
import { StoryReader } from "./components/StoryReader";
import { H2HScreen } from "./components/H2HScreen";
import { H2HResultReveal } from "./components/H2HResultReveal";
import { ArchiveBrief, H2HChallenge } from "./types";
import { cn } from "./utils/cn";
import { DOTDVoting } from "./components/DOTDVoting";
import { F1Standings } from "./components/F1Standings";
import WeatherRoom from "./components/WeatherRoom";
import {
  fetchRaceWeekendWeather,
  RaceWeekendWeather,
  scoreWeatherPrediction,
} from "./services/weatherService";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

// --- Components ---

const Skeleton = ({ className, key }: { className?: string; key?: any }) => (
  <div className={cn("animate-pulse bg-white/5 rounded-lg", className)} />
);

const CATEGORIES: { id: any; label: string; icon: string; color: string }[] = [
  { id: "strategy", label: "Strategy", icon: "🔧", color: "bg-red-500" },
  { id: "tyres", label: "Tyres", icon: "🔴", color: "bg-amber-500" },
  { id: "regulations", label: "Regulations", icon: "📋", color: "bg-blue-500" },
  { id: "2026", label: "2026 Season", icon: "⚡", color: "bg-purple-500" },
  { id: "cars", label: "Cars & Tech", icon: "🏎️", color: "bg-teal-500" },
  { id: "history", label: "History", icon: "🏆", color: "bg-yellow-600" },
];

const DriverCard = ({
  imageUrl,
  teamId,
  username,
  tier,
  points,
  userId,
  stats,
}: {
  imageUrl: string;
  teamId: string;
  username: string;
  tier: string;
  points: number;
  userId: string;
  stats: UserStats;
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const team = F1_TEAMS.find((t) => t.id === teamId) || F1_TEAMS[0];
  const driverNumber = (parseInt(userId.replace(/\D/g, "") || "0") % 99) + 1;

  // Stats for back
  const racesEntered = stats.history.length;

  const agreements = safeGet<any>(STORAGE_KEYS.PADDY_AGREEMENTS, { agreed: 0 });

  const totalPredictions = stats.history.reduce(
    (acc, h) => acc + (h.predictions?.length || 0),
    0,
  );
  const correctPredictions = stats.history.reduce((acc, h) => {
    const raceLockedAnswers = stats.lockedAnswers?.[h.raceId] || {};
    return (
      acc +
      h.predictions.filter(
        (p) => p.selectedAnswer === raceLockedAnswers[p.questionId],
      ).length
    );
  }, 0);
  const accuracy =
    totalPredictions > 0
      ? Math.round((correctPredictions / totalPredictions) * 100)
      : 0;

  const bestRace =
    stats.history.length > 0
      ? stats.history.reduce((prev, current) =>
          prev.points > current.points ? prev : current,
        )
      : null;

  // Favourite category calculation
  const categoryStats: Record<string, { total: number; correct: number }> = {};
  stats.history.forEach((h) => {
    const raceLockedAnswers = stats.lockedAnswers?.[h.raceId] || {};
    h.predictions.forEach((p) => {
      const question = STATIC_PREDICTION_QUESTIONS.find(
        (sq) => sq.id === p.questionId,
      );
      if (question) {
        if (!categoryStats[question.category])
          categoryStats[question.category] = { total: 0, correct: 0 };
        categoryStats[question.category].total++;
        if (p.selectedAnswer === raceLockedAnswers[p.questionId]) {
          categoryStats[question.category].correct++;
        }
      }
    });
  });

  let favoriteCategory = "None";
  let maxAccuracy = -1;
  Object.entries(categoryStats).forEach(([cat, s]) => {
    const acc = s.correct / s.total;
    if (acc > maxAccuracy) {
      maxAccuracy = acc;
      favoriteCategory = cat;
    }
  });

  const last5Races = stats.history.slice(0, 5).reverse();

  // School Stats
  const completedCount = stats.schoolProgress?.completedLessonIds.length || 0;
  const knowledgeScore = Math.round((completedCount / LESSONS.length) * 100);

  const schoolCategoryStats = CATEGORIES.map((cat) => {
    const catLessons = LESSONS.filter((l) => l.category === cat.id);
    const completed = catLessons.filter((l) =>
      stats.schoolProgress?.completedLessonIds.includes(l.id),
    ).length;
    return {
      ...cat,
      ratio: catLessons.length > 0 ? completed / catLessons.length : 0,
    };
  });
  const strongestSchoolSubject = [...schoolCategoryStats].sort(
    (a, b) => b.ratio - a.ratio,
  )?.[0];

  return (
    <div
      className="relative w-full max-w-[300px] aspect-[2/3] cursor-pointer flip-container"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="relative w-full h-full flip-inner"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front Side */}
        <div className="absolute inset-0 flip-front rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-card-bg">
          {/* Glossy Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-15 pointer-events-none z-20" />

          {/* Generated Image */}
          <div className="h-[65%] w-full relative overflow-hidden">
            <img
              src={imageUrl}
              alt="Driver"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Info Section */}
          <div
            className={cn(
              "h-[35%] w-full p-5 flex flex-col justify-between relative",
              team.bg,
            )}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            <div className="relative z-10 flex justify-between items-start">
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-white/70">
                  {team.name}
                </span>
                <h3 className="text-xl font-black italic uppercase text-white leading-none mt-1">
                  {username}
                </h3>
              </div>
              <span className="text-3xl font-black italic text-white/20">
                #{driverNumber}
              </span>
            </div>

            <div className="relative z-10 flex justify-between items-end">
              <div className="flex flex-col gap-1">
                <span className="text-[8px] font-black uppercase tracking-tighter text-white/50">
                  Current Tier
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest text-white">
                  {tier}
                </span>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-[8px] font-black uppercase tracking-tighter text-white/50">
                  Season Points
                </span>
                <span className="text-sm font-black italic text-white">
                  {points} PTS
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div
          className="absolute inset-0 flip-back rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-card-bg flex flex-col p-6"
          style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
        >
          {/* Glossy Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-15 pointer-events-none z-20" />

          {/* Watermark Logo */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.08] z-0">
            <Flag size={180} className={team.text} />
          </div>

          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3
                  className={cn(
                    "text-xs font-black uppercase tracking-[0.2em]",
                    team.text,
                  )}
                >
                  Season Record
                </h3>
                <p className="text-[10px] text-gray-500 font-bold uppercase mt-1">
                  {racesEntered} Races Entered
                </p>
              </div>
              <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-full">
                <Flame size={10} className="text-orange-500" />
                <span className="text-[10px] font-black italic">
                  {stats.streak}
                </span>
              </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <span className="text-6xl font-black italic text-white leading-none">
                {accuracy}%
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 mt-2">
                Prediction Accuracy
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex flex-col gap-1">
                <span className="text-[8px] font-black uppercase tracking-tighter text-gray-500">
                  Knowledge Score
                </span>
                <span className="text-[10px] font-black uppercase text-white">
                  {knowledgeScore}%
                </span>
                <span className="text-[9px] font-bold text-brand italic">
                  {completedCount} Lessons
                </span>
              </div>
              <div className="flex flex-col gap-1 items-end text-right">
                <span className="text-[8px] font-black uppercase tracking-tighter text-gray-500">
                  Paddy Agreements
                </span>
                <span className="text-[10px] font-black uppercase text-white">
                  {
                    JSON.parse(
                      localStorage.getItem("paddock_paddy_agreements") ||
                        '{"agreed":0}',
                    ).agreed
                  }
                </span>
                <span className="text-[9px] font-bold text-brand italic">
                  🎧 Engineering Trust
                </span>
              </div>
            </div>

            <div className="mt-8">
              <span className="text-[8px] font-black uppercase tracking-tighter text-gray-500 mb-2 block">
                Form Guide
              </span>
              <div className="flex gap-2">
                {[...Array(5)].map((_, i) => {
                  const race = last5Races[i];
                  let color = "bg-white/5";
                  if (race) {
                    if (race.points >= 40) color = "bg-emerald-500";
                    else if (race.points >= 20) color = "bg-amber-500";
                    else color = "bg-brand";
                  }
                  return (
                    <div key={i} className={cn("size-4 rounded-sm", color)} />
                  );
                })}
              </div>
            </div>

            <div className="absolute bottom-0 right-0">
              <ArrowLeft size={16} className="text-gray-500 rotate-180" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const OnboardingScreen = ({
  onComplete,
}: {
  onComplete: (teamId: string) => void;
}) => {
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null);

  return (
    <div className="fixed inset-0 z-[200] bg-black flex flex-col p-6 overflow-y-auto">
      <div className="mt-12 mb-8">
        <h1 className="text-4xl font-black italic uppercase leading-none mb-4">
          Welcome to
          <br />
          <span className="text-brand">The Paddock</span>
        </h1>
        <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">
          Select your favorite team to personalize your experience
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 mb-24">
        {F1_TEAMS.map((team) => (
          <button
            key={team.id}
            onClick={() => setSelectedTeam(team.id)}
            className={cn(
              "flex items-center justify-between p-5 rounded-2xl border-2 transition-all active:scale-95",
              selectedTeam === team.id
                ? "border-white bg-white/10"
                : "border-white/5 bg-white/5",
            )}
          >
            <div className="flex items-center gap-4">
              <div className={cn("size-3 rounded-full", team.bg)} />
              <span className="font-black uppercase italic text-sm">
                {team.name}
              </span>
            </div>
            {selectedTeam === team.id && (
              <CheckCircle2 size={20} className="text-white" />
            )}
          </button>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black via-black to-transparent">
        <button
          disabled={!selectedTeam}
          onClick={() => selectedTeam && onComplete(selectedTeam)}
          className={cn(
            "w-full py-5 rounded-full font-black uppercase tracking-widest text-sm transition-all shadow-xl",
            selectedTeam
              ? "bg-white text-black shadow-white/10"
              : "bg-white/5 text-gray-500 cursor-not-allowed",
          )}
        >
          Start Racing
        </button>
      </div>
    </div>
  );
};

const GlossaryBottomSheet = ({
  term,
  onClose,
}: {
  term: string | null;
  onClose: () => void;
}) => {
  if (!term) return null;
  const data = GLOSSARY[term];
  if (!data) return null;

  const IconMap: Record<string, any> = {
    Zap,
    ArrowUpCircle,
    MoveRight,
    RotateCcw,
    BatteryCharging,
    Wind,
  };
  const Icon = IconMap[data.icon] || Info;

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      className="fixed inset-x-0 bottom-0 z-[100] bg-card-bg border-t border-white/10 rounded-t-[32px] p-8 pb-12 shadow-[0_-20px_40px_rgba(0,0,0,0.5)] max-w-md mx-auto"
    >
      <div className="flex justify-center mb-6">
        <div className="w-12 h-1.5 bg-white/10 rounded-full" />
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="size-14 rounded-2xl bg-brand/10 flex items-center justify-center text-brand">
          <Icon size={32} />
        </div>
        <div>
          <h3 className="text-2xl font-black italic uppercase tracking-tight">
            {data.term}
          </h3>
          <p className="text-[10px] font-bold text-brand uppercase tracking-widest">
            2026 Regulation Term
          </p>
        </div>
      </div>

      <p className="text-gray-400 leading-relaxed text-sm mb-8">
        {data.definition}
      </p>

      <button
        onClick={onClose}
        className="w-full bg-white text-black py-4 rounded-full font-black uppercase tracking-widest text-sm active:scale-95 transition-all"
      >
        Got it
      </button>
    </motion.div>
  );
};

const GlossaryLink = ({
  term,
  children,
  onOpen,
}: {
  term: string;
  children?: React.ReactNode;
  onOpen: (term: string) => void;
}) => (
  <span
    onClick={(e) => {
      e.stopPropagation();
      onOpen(term);
    }}
    className="text-brand font-bold cursor-help underline decoration-brand/30 underline-offset-2 hover:decoration-brand transition-all"
  >
    {children || term}
  </span>
);

const renderTextWithGlossary = (
  text: string,
  onOpen: (term: string) => void,
) => {
  const terms = Object.keys(GLOSSARY);
  let parts: (string | React.ReactNode)[] = [text];

  terms.forEach((term) => {
    const newParts: (string | React.ReactNode)[] = [];
    parts.forEach((part) => {
      if (typeof part === "string") {
        const regex = new RegExp(`(${term})`, "gi");
        const split = part.split(regex);
        split.forEach((s) => {
          if (s.toLowerCase() === term.toLowerCase()) {
            newParts.push(
              React.createElement(
                GlossaryLink,
                {
                  key: term + Math.random(),
                  term,
                  onOpen,
                },
                s,
              ),
            );
          } else if (s !== "") {
            newParts.push(s);
          }
        });
      } else {
        newParts.push(part);
      }
    });
    parts = newParts;
  });

  return <>{parts}</>;
};

const DOTDLeaderboardSection = () => {
  const [view, setView] = useState<"paddock" | "official">("paddock");

  const mockData: SeasonDOTD[] = [
    { driverId: "VER", paddockWins: 5, officialWins: 4, teamColor: "#3671C6" },
    { driverId: "NOR", paddockWins: 4, officialWins: 3, teamColor: "#FF8700" },
    { driverId: "LEC", paddockWins: 3, officialWins: 5, teamColor: "#E8002D" },
    { driverId: "HAM", paddockWins: 2, officialWins: 1, teamColor: "#27F4D2" },
    { driverId: "PIA", paddockWins: 1, officialWins: 2, teamColor: "#FF8700" },
  ];

  const chartData = {
    labels: mockData.map((d) => d.driverId),
    datasets: [
      {
        label: "Paddock Vote",
        data: mockData.map((d) => d.paddockWins),
        backgroundColor: mockData.map(
          (d) => d.teamColor + (view === "paddock" ? "FF" : "44"),
        ),
        borderRadius: 4,
      },
      {
        label: "Official F1",
        data: mockData.map((d) => d.officialWins),
        backgroundColor: mockData.map(
          (d) => d.teamColor + (view === "official" ? "FF" : "44"),
        ),
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    indexAxis: "y" as const,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: "#555" } },
      y: {
        grid: { display: false },
        ticks: { color: "#fff", font: { weight: "bold" as any } },
      },
    },
  };

  return (
    <section className="bg-card-bg p-5 rounded-2xl border border-white/5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xs font-black uppercase tracking-widest text-brand">
          Season DOTD
        </h3>
        <div className="flex bg-white/5 p-1 rounded-lg">
          <button
            onClick={() => setView("paddock")}
            className={cn(
              "px-3 py-1 rounded-md text-[8px] font-black uppercase transition-all",
              view === "paddock" ? "bg-brand text-white" : "text-gray-500",
            )}
          >
            Paddock
          </button>
          <button
            onClick={() => setView("official")}
            className={cn(
              "px-3 py-1 rounded-md text-[8px] font-black uppercase transition-all",
              view === "official" ? "bg-brand text-white" : "text-gray-500",
            )}
          >
            Official
          </button>
        </div>
      </div>
      <div className="h-64">
        <Bar data={chartData} options={options} />
      </div>
      <div className="mt-4 flex gap-4 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-brand"></div>
          <span className="text-[8px] font-bold text-gray-500 uppercase">
            Paddock Vote
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-white/20"></div>
          <span className="text-[8px] font-bold text-gray-500 uppercase">
            Official Result
          </span>
        </div>
      </div>
    </section>
  );
};

const LastUpdated = ({ timestamp }: { timestamp: number | null }) => {
  if (!timestamp) return null;
  const mins = Math.floor((Date.now() - timestamp) / 60000);
  return (
    <div className="text-[8px] text-gray-600 uppercase font-bold tracking-widest mt-1 text-center">
      Last updated {mins === 0 ? "just now" : `${mins}m ago`}
    </div>
  );
};

const BottomNav = ({
  activeTab,
  setActiveTab,
  isRaceWeekend,
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isRaceWeekend: boolean;
}) => {
  const tabs = [
    { id: "home", icon: HomeIcon, label: "Home" },
    { id: "predict", icon: Target, label: "Predict" },
    { id: "silly-season", icon: Newspaper, label: "Rumours" },
    { id: "archive", icon: Library, label: "Archive" },
    { id: "race", icon: Flag, label: "Race" },
    { id: "leaderboard", icon: Trophy, label: "Leader" },
    { id: "profile", icon: User, label: "Profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass border-t border-white/10 px-4 pb-8 pt-3 z-50 flex justify-between items-center max-w-md mx-auto">
      {tabs.map((tab) => {
        const isDisabled = tab.id === "race" && !isRaceWeekend;
        return (
          <button
            key={tab.id}
            disabled={isDisabled}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex flex-col items-center gap-1 transition-all duration-200 relative group",
              activeTab === tab.id
                ? "text-brand scale-110"
                : "text-gray-500 hover:text-white",
              isDisabled && "opacity-30 cursor-not-allowed grayscale",
            )}
          >
            <tab.icon size={24} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">
              {tab.label}
            </span>
            {isDisabled && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black border border-white/10 px-2 py-1 rounded text-[8px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                Race weekend starts in 2 days
              </div>
            )}
          </button>
        );
      })}
    </nav>
  );
};

// --- Screens ---

const Countdown = ({ targetDate }: { targetDate: string }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0 });

  useEffect(() => {
    const calculate = () => {
      const diff = new Date(targetDate).getTime() - new Date().getTime();
      if (diff <= 0) return { days: 0, hours: 0, mins: 0 };

      return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / 1000 / 60) % 60),
      };
    };

    setTimeLeft(calculate());
    const timer = setInterval(() => setTimeLeft(calculate()), 60000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-4 mt-6">
      <div className="flex flex-col items-center">
        <span className="text-2xl font-black tabular-nums">
          {String(timeLeft.days).padStart(2, "0")}
        </span>
        <span className="text-[10px] uppercase text-white/60 font-bold">
          Days
        </span>
      </div>
      <span className="text-2xl font-light text-white/30">:</span>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-black tabular-nums">
          {String(timeLeft.hours).padStart(2, "0")}
        </span>
        <span className="text-[10px] uppercase text-white/60 font-bold">
          Hours
        </span>
      </div>
      <span className="text-2xl font-light text-white/30">:</span>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-black tabular-nums">
          {String(timeLeft.mins).padStart(2, "0")}
        </span>
        <span className="text-[10px] uppercase text-white/60 font-bold">
          Mins
        </span>
      </div>
    </div>
  );
};

const SillySeasonTeaser = ({
  onNavigate,
}: {
  onNavigate: (tab: string) => void;
}) => {
  const [rumours, setRumours] = useState<Rumour[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("paddock_silly_season_rumours");
    if (saved) setRumours(JSON.parse(saved));
    else setRumours(SEED_RUMOURS);
  }, []);

  const activeRumours = rumours.filter((r) => r.status === "active");
  const topRumour = activeRumours.sort((a, b) => {
    const totalA =
      a.communityVotes.true +
      a.communityVotes.false +
      a.communityVotes.tooEarly;
    const totalB =
      b.communityVotes.true +
      b.communityVotes.false +
      b.communityVotes.tooEarly;
    return totalB - totalA;
  })[0];

  if (!topRumour) return null;

  const total =
    topRumour.communityVotes.true +
    topRumour.communityVotes.false +
    topRumour.communityVotes.tooEarly;
  const truePercent =
    Math.round((topRumour.communityVotes.true / total) * 100) || 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => onNavigate("silly-season")}
      className="bg-card-bg border border-white/10 rounded-2xl p-5 relative overflow-hidden group cursor-pointer"
    >
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <span className="text-6xl">🗞️</span>
      </div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-black uppercase tracking-widest text-brand">
              Silly Season
            </h3>
          </div>
          <div className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest text-gray-500">
            {activeRumours.length} Active Rumours
          </div>
        </div>
        <p className="text-sm font-black italic mb-3 line-clamp-2">
          "{topRumour.headline}"
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-gray-500">
            <span>Community Verdict</span>
            <span className="text-emerald-500">{truePercent}% True</span>
          </div>
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500"
              style={{ width: `${truePercent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] font-black text-brand uppercase tracking-widest">
          Vote Now <ChevronRight size={14} />
        </div>
      </div>
    </motion.section>
  );
};

const HomeScreen = ({
  onNavigate,
  schedule,
  loading,
  onOpenGlossary,
  unlockCircuit,
  onTriggerLesson,
  onOpenWeatherRoom,
  weather,
  isRaceWeekend,
  standings,
  favoriteDriverId,
  onFavoriteDriverChange,
}: {
  onNavigate: (tab: string) => void;
  schedule: { data: ErgastRace[]; lastUpdated: number } | null;
  loading: boolean;
  onOpenGlossary: (term: string) => void;
  unlockCircuit: (id: string) => void;
  onTriggerLesson: (conditions: any) => void;
  onOpenWeatherRoom: () => void;
  weather: RaceWeekendWeather | null;
  isRaceWeekend: boolean;
  standings: ErgastDriverStanding[] | null;
  favoriteDriverId?: string;
  onFavoriteDriverChange: (driverId: string | null) => void;
}) => {
  const { stats, addBonusXP, setLastLessonShownDate } = usePaddockStore();
  const [triviaAnswered, setTriviaAnswered] = useState(false);
  const [triviaResult, setTriviaResult] = useState<"correct" | "wrong" | null>(
    null,
  );
  const [selectedCircuit, setSelectedCircuit] = useState<Circuit | null>(null);

  const nextRace = schedule?.data.find(
    (r) => new Date(`${r.date}T${r.time || "00:00:00Z"}`) > new Date(),
  );
  const currentCircuit = nextRace
    ? CIRCUITS.find(
        (c) =>
          c.name.toLowerCase().includes(nextRace.raceName.toLowerCase()) ||
          nextRace.raceName.toLowerCase().includes(c.name.toLowerCase()) ||
          c.country.toLowerCase() ===
            nextRace.Circuit.Location.country.toLowerCase(),
      )
    : CIRCUITS[0];
  const favoriteDriver = getFavoriteDriverSummary(standings, favoriteDriverId);

  const dailyLesson = React.useMemo(() => {
    const today = new Date().toISOString().split("T")[0];
    if (stats.schoolProgress?.lastLessonShownDate === today) return null;

    // Find a lesson relevant to the next circuit
    const relevant = LESSONS.find(
      (l) =>
        !stats.schoolProgress?.completedLessonIds.includes(l.id) &&
        (l.triggerConditions.circuitId === currentCircuit?.id ||
          l.difficulty === 1),
    );
    return relevant;
  }, [
    stats.schoolProgress?.completedLessonIds,
    stats.schoolProgress?.lastLessonShownDate,
    currentCircuit,
  ]);

  const handleTrivia = (option: string) => {
    if (triviaAnswered) return;
    setTriviaAnswered(true);
    if (option === DAILY_TRIVIA.correctAnswer) {
      setTriviaResult("correct");
      addBonusXP(DAILY_TRIVIA.xp);
    } else {
      setTriviaResult("wrong");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col gap-6"
    >
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-black tracking-tight italic uppercase">
          The <span className="text-brand">Paddock</span>
        </h1>
        <div className="w-10 h-10 rounded-xl bg-card-bg border border-white/10 flex items-center justify-center overflow-hidden">
          {stats.driverCardUrl ? (
            <img
              src={stats.driverCardUrl}
              alt="Driver"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <User size={20} className="text-gray-400" />
          )}
        </div>
      </header>

      <section className="bg-card-bg border border-white/5 rounded-2xl p-5 overflow-hidden relative">
        <div className="absolute top-0 right-0 h-full w-1 bg-brand/70" />
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Award size={16} className="text-brand" />
            <h3 className="text-xs font-black uppercase tracking-widest">
              Favourite Driver
            </h3>
          </div>
          {favoriteDriver && (
            <button
              type="button"
              onClick={() => onFavoriteDriverChange(null)}
              className="flex items-center gap-1 text-[9px] font-black text-gray-500 uppercase tracking-widest hover:text-brand transition-colors"
            >
              <XCircle size={12} />
              Remove
            </button>
          )}
        </div>

        {favoriteDriver ? (
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                {favoriteDriver.teamName}
              </p>
              <p className="text-xl font-black italic uppercase text-white leading-tight">
                {favoriteDriver.fullName}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[10px] font-bold uppercase text-gray-500">
                P{favoriteDriver.position}
              </p>
              <p className="text-lg font-black text-brand">
                {favoriteDriver.points} pts
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-gray-400 leading-relaxed">
              {favoriteDriverId
                ? "Favourite saved. Loading the latest standings..."
                : "No favourite driver selected yet."}
            </p>
            {!favoriteDriverId && (
              <button
                type="button"
                onClick={() => onNavigate("leaderboard")}
                className="shrink-0 bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all"
              >
                Pick one
              </button>
            )}
          </div>
        )}
      </section>

      {/* Hero Section: Circuit DNA Preview */}
      {loading ? (
        <Skeleton className="h-48 w-full" />
      ) : currentCircuit ? (
        <div className="space-y-4">
          <div onClick={() => setSelectedCircuit(currentCircuit)}>
            <CircuitDNACard
              circuit={currentCircuit}
              isCondensed={true}
              onTriggerLesson={(id) => {
                const lesson = LESSONS.find((l) => l.id === id);
                if (lesson) onTriggerLesson({ lesson });
              }}
            />
          </div>

          {/* Weather Watch Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onOpenWeatherRoom}
            className="bg-blue-600/10 border border-blue-500/20 rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:bg-blue-500/20 transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                {weather?.current.condition.emoji || <CloudRain size={20} />}
              </div>
              <div>
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">
                  Weather Watch
                </p>
                <p className="text-xs font-bold text-white">
                  {weather
                    ? `${weather.current.condition.label} • ${weather.current.temp}°C`
                    : "Analyzing Forecast..."}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[8px] font-black text-blue-400 uppercase tracking-widest border border-blue-500/30 px-2 py-1 rounded">
              Open Room <ChevronRight size={10} />
            </div>
          </motion.div>
        </div>
      ) : (
        <section
          className={cn(
            "rounded-2xl p-6 relative overflow-hidden shadow-2xl",
            isRaceWeekend
              ? "f1-gradient shadow-brand/20"
              : "bg-card-bg border border-white/10 shadow-black/50",
          )}
        >
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-white/80 uppercase tracking-widest">
                {isRaceWeekend ? "Active Race" : "Next Race"}
              </span>
              <div className="h-px flex-1 bg-white/20"></div>
            </div>
            <h2 className="text-3xl font-black mb-4 italic">
              {nextRace?.raceName || "Monaco Grand Prix"}
            </h2>
            <Countdown
              targetDate={`${nextRace?.date || "2024-05-26"}T${nextRace?.time || "13:00:00Z"}`}
            />
            <button
              onClick={() =>
                isRaceWeekend ? onNavigate("race") : onNavigate("predict")
              }
              className={cn(
                "mt-8 w-full font-black py-3 rounded-full transition-all active:scale-95 uppercase text-sm tracking-tighter",
                isRaceWeekend ? "bg-white text-brand" : "bg-brand text-white",
              )}
            >
              {isRaceWeekend ? "Race Details" : "Set Predictions"}
            </button>
          </div>
        </section>
      )}

      {/* Silly Season Teaser */}
      <SillySeasonTeaser onNavigate={onNavigate} />

      {/* Daily Briefing Card */}
      {dailyLesson && (
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => onTriggerLesson({ lesson: dailyLesson })}
          className="bg-brand/10 border border-brand/20 rounded-2xl p-5 relative overflow-hidden group cursor-pointer shadow-lg shadow-brand/5"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <GraduationCap size={80} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-xl bg-brand/10 flex items-center justify-center text-brand">
                  <BookOpen size={18} />
                </div>
                <h3 className="text-xs font-black uppercase tracking-widest">
                  Daily Briefing
                </h3>
              </div>
              <div className="flex items-center gap-1 bg-brand text-white px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest">
                New Lesson
              </div>
            </div>
            <p className="text-sm font-black italic mb-1">
              {dailyLesson.title}
            </p>
            <p className="text-xs text-gray-400 leading-relaxed max-w-[80%]">
              {dailyLesson.description}
            </p>
            <div className="mt-4 flex items-center gap-2 text-[10px] font-black text-brand uppercase tracking-widest">
              Start Learning <ChevronRight size={14} />
            </div>
          </div>
        </motion.section>
      )}

      <AnimatePresence>
        {selectedCircuit && (
          <div
            className="fixed inset-0 z-[300] flex items-end justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedCircuit(null)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-md bg-dark-bg border border-white/10 rounded-t-[2.5rem] p-6 pb-12 shadow-2xl overflow-y-auto max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-12 h-1.5 bg-white/10 rounded-full mx-auto mb-8" />
              <CircuitDNACard
                circuit={selectedCircuit}
                onUnlock={unlockCircuit}
                onTriggerLesson={(id) => {
                  const lesson = LESSONS.find((l) => l.id === id);
                  if (lesson) onTriggerLesson({ lesson });
                }}
              />
              <button
                onClick={() => setSelectedCircuit(null)}
                className="mt-8 w-full py-4 bg-white/5 border border-white/10 rounded-full text-xs font-black uppercase tracking-widest text-gray-500"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Daily Challenge Section */}
      {!isRaceWeekend && (
        <section className="bg-card-bg border border-white/5 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-yellow-500" />
              <h3 className="text-xs font-black uppercase tracking-widest">
                Daily Challenge
              </h3>
            </div>
            <span className="text-[10px] font-bold text-brand uppercase">
              +5 XP
            </span>
          </div>

          <p className="text-sm font-bold mb-4">{DAILY_TRIVIA.question}</p>

          <div className="grid grid-cols-1 gap-2">
            {DAILY_TRIVIA.options.map((opt) => (
              <button
                key={opt}
                disabled={triviaAnswered}
                onClick={() => handleTrivia(opt)}
                className={cn(
                  "text-left p-3 rounded-xl text-xs font-bold border transition-all",
                  triviaAnswered && opt === DAILY_TRIVIA.correctAnswer
                    ? "bg-emerald-500/20 border-emerald-500 text-emerald-500"
                    : triviaAnswered &&
                        triviaResult === "wrong" &&
                        opt !== DAILY_TRIVIA.correctAnswer
                      ? "bg-white/5 border-transparent opacity-50"
                      : "bg-white/5 border-transparent hover:border-white/20",
                )}
              >
                {opt}
              </button>
            ))}
          </div>
          {triviaResult === "correct" && (
            <p className="text-[10px] text-emerald-500 font-bold mt-3 uppercase text-center">
              Correct! +5 XP Added
            </p>
          )}
        </section>
      )}

      {/* History Card */}
      {!isRaceWeekend && (
        <section className="bg-brand/10 border border-brand/20 rounded-2xl p-5 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Trophy size={16} className="text-brand" />
              <h3 className="text-xs font-black uppercase tracking-widest">
                This Week in History
              </h3>
            </div>
            <p className="text-sm font-black italic mb-1">
              {F1_HISTORY_FACT.title}
            </p>
            <p className="text-[10px] text-brand font-bold uppercase mb-3">
              {F1_HISTORY_FACT.date}
            </p>
            <p className="text-xs text-gray-400 leading-relaxed">
              {renderTextWithGlossary(F1_HISTORY_FACT.fact, onOpenGlossary)}
            </p>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-5">
            <Timer size={100} />
          </div>
        </section>
      )}

      {/* Class of 2026 Card */}
      <section className="bg-card-bg border border-white/5 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Flag size={16} className="text-brand" />
            <h3 className="text-xs font-black uppercase tracking-widest">
              Class of 2026
            </h3>
          </div>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            New Entries
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white/5 rounded-xl p-4 border border-white/5">
            <div className="flex items-center gap-2 mb-3">
              <div className="size-6 rounded bg-blue-600"></div>
              <span className="text-xs font-black uppercase italic">
                Cadillac
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500 uppercase font-bold">
                  Best Finish
                </span>
                <span className="font-black">P8</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500 uppercase font-bold">
                  Points
                </span>
                <span className="font-black">12</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500 uppercase font-bold">
                  Reliability
                </span>
                <span className="text-emerald-500 font-black">8.5</span>
              </div>
            </div>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-white/5">
            <div className="flex items-center gap-2 mb-3">
              <div className="size-6 rounded bg-red-600"></div>
              <span className="text-xs font-black uppercase italic">Audi</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500 uppercase font-bold">
                  Best Finish
                </span>
                <span className="font-black">P6</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500 uppercase font-bold">
                  Points
                </span>
                <span className="font-black">18</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500 uppercase font-bold">
                  Reliability
                </span>
                <span className="text-yellow-500 font-black">7.2</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-4">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 text-center">
            Fan Expectations Vote
          </p>
          <div className="flex gap-2">
            {["Exceeded", "Met", "Disappointed"].map((vote) => (
              <button
                key={vote}
                className="flex-1 bg-white/5 hover:bg-white/10 border border-white/5 py-2 rounded-lg text-[9px] font-black uppercase tracking-tighter transition-all active:scale-95"
              >
                {vote}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Form Guide Section */}
      {!isRaceWeekend && (
        <section className="bg-card-bg border border-white/5 rounded-2xl p-5">
          <h3 className="text-xs font-black uppercase tracking-widest mb-4">
            Driver Form Guide
          </h3>
          <div className="space-y-3">
            {DRIVER_FORM_GUIDE.map((d) => (
              <div
                key={d.driver}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
              >
                <div className="flex flex-col">
                  <span className="text-xs font-bold">{d.driver}</span>
                  <span className="text-[9px] text-gray-500 uppercase">
                    {d.team}
                  </span>
                </div>
                <div className="flex gap-1">
                  {d.results.map((res, i) => (
                    <span
                      key={i}
                      className={cn(
                        "text-[9px] font-black w-6 h-6 rounded flex items-center justify-center",
                        res === "P1"
                          ? "bg-yellow-500 text-black"
                          : res === "P2"
                            ? "bg-gray-300 text-black"
                            : res === "P3"
                              ? "bg-orange-500 text-black"
                              : "bg-white/10 text-gray-400",
                      )}
                    >
                      {res}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => onNavigate("predict")}
          className="bg-card-bg border border-white/5 p-5 rounded-2xl flex flex-col items-start gap-4 transition-all active:scale-95 text-left group hover:border-brand/50"
        >
          <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center group-hover:bg-brand/20">
            <Target size={20} className="text-brand" />
          </div>
          <span className="text-sm font-black leading-tight uppercase italic">
            Make
            <br />
            Predictions
          </span>
        </button>

        <button
          onClick={() => (isRaceWeekend ? onNavigate("race") : null)}
          className={cn(
            "bg-card-bg border border-white/5 p-5 rounded-2xl flex flex-col items-start gap-4 transition-all active:scale-95 text-left group",
            isRaceWeekend
              ? "hover:border-brand/50"
              : "opacity-30 cursor-not-allowed",
          )}
        >
          <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center group-hover:bg-brand/20">
            <Zap size={20} className="text-brand" />
          </div>
          <span className="text-sm font-black leading-tight uppercase italic">
            Live
            <br />
            War Room
          </span>
        </button>
      </div>

      <section className="bg-card-bg/50 backdrop-blur-sm border border-white/5 rounded-2xl p-5 flex justify-between items-center">
        {loading ? (
          <Skeleton className="h-12 w-full" />
        ) : (
          <>
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                Season Points
              </span>
              <span className="text-xl font-black">
                {stats.totalPoints.toLocaleString()}
              </span>
            </div>
            <div className="h-8 w-px bg-white/10"></div>
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                Global Rank
              </span>
              <span className="text-xl font-black text-brand">#422</span>
            </div>
            <div className="h-8 w-px bg-white/10"></div>
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                Streak
              </span>
              <span className="text-xl font-black">{stats.streak}🔥</span>
            </div>
          </>
        )}
      </section>
    </motion.div>
  );
};

const ChampionshipShakeUp = ({
  standings,
  prevStandings,
  constructorStandings,
  prevConstructorStandings,
}: {
  standings: ErgastDriverStanding[] | null;
  prevStandings: ErgastDriverStanding[] | null;
  constructorStandings: any[] | null;
  prevConstructorStandings: any[] | null;
}) => {
  if (!standings || !prevStandings) return null;

  const topMovers = standings
    .map((d) => {
      const prev = prevStandings.find(
        (p) => p.Driver.driverId === d.Driver.driverId,
      );
      const change = prev ? parseInt(prev.position) - parseInt(d.position) : 0;
      return { ...d, change };
    })
    .sort((a, b) => b.change - a.change)
    .filter((d) => d.change !== 0)
    .slice(0, 3);

  const topFallers = standings
    .map((d) => {
      const prev = prevStandings.find(
        (p) => p.Driver.driverId === d.Driver.driverId,
      );
      const change = prev ? parseInt(prev.position) - parseInt(d.position) : 0;
      return { ...d, change };
    })
    .sort((a, b) => a.change - b.change)
    .filter((d) => d.change !== 0)
    .slice(0, 3);

  return (
    <div className="w-full bg-card-bg rounded-2xl border border-brand/20 p-6 shadow-xl shadow-brand/5">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp size={16} className="text-brand" />
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white">
          Championship Shake-Up
        </h3>
      </div>

      <div className="space-y-6">
        {topMovers.length > 0 && (
          <div>
            <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-3">
              Biggest Climbers
            </p>
            <div className="space-y-3">
              {topMovers.map((mover) => (
                <div
                  key={mover.Driver.driverId}
                  className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/5"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-black italic text-white">
                      P{mover.position}
                    </span>
                    <span className="text-xs font-bold">
                      {mover.Driver.familyName}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-500 font-black text-[10px]">
                    <TrendingUp size={10} />
                    <span>+{mover.change}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {topFallers.length > 0 && (
          <div>
            <p className="text-[10px] font-black text-brand uppercase tracking-widest mb-3">
              Tough Weekend
            </p>
            <div className="space-y-3">
              {topFallers.map((faller) => (
                <div
                  key={faller.Driver.driverId}
                  className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/5"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-black italic text-white">
                      P{faller.position}
                    </span>
                    <span className="text-xs font-bold">
                      {faller.Driver.familyName}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-brand font-black text-[10px]">
                    <TrendingDown size={10} />
                    <span>{faller.change}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 pt-6 border-t border-white/5">
        <p className="text-[10px] text-gray-500 italic leading-relaxed">
          "The championship battle intensifies as{" "}
          {topMovers[0]?.Driver.familyName} makes a significant jump, while{" "}
          {topFallers[0]?.Driver.familyName} faces a setback in the standings."
        </p>
      </div>
    </div>
  );
};

const PredictScreen = ({
  onNavigate,
  lastResults,
  lastQualy,
  onOpenGlossary,
  standings,
  constructorStandings,
  schedule,
  loading,
  unlockCircuit,
  onTriggerLesson,
  prevStandings,
  prevConstructorStandings,
  onOpenPaddyChat,
  onOpenSimulator,
  setUnlockedArchive,
  onRevealH2H,
}: {
  onNavigate: (tab: string) => void;
  lastResults: { data: ErgastResult[]; lastUpdated: number } | null;
  lastQualy: { data: any[]; lastUpdated: number } | null;
  onOpenGlossary: (term: string) => void;
  standings: { data: ErgastDriverStanding[]; lastUpdated: number } | null;
  constructorStandings: { data: any[]; lastUpdated: number } | null;
  schedule: { data: ErgastRace[]; lastUpdated: number } | null;
  loading: boolean;
  unlockCircuit: (id: string) => void;
  onTriggerLesson: (conditions: any) => void;
  prevStandings: ErgastDriverStanding[] | null;
  prevConstructorStandings: any[] | null;
  onOpenPaddyChat: (msg?: string) => void;
  onOpenSimulator: (driverId?: string) => void;
  setUnlockedArchive: (archive: ArchiveBrief | null) => void;
  onRevealH2H: (challenge: H2HChallenge) => void;
}) => {
  const {
    stats,
    savePredictions,
    saveDOTDPrediction,
    lockCorrectAnswers,
    markRaceAsScored,
    teamPerformance,
    syncH2HPredictions,
    updateH2HRecord,
    addBonusXP,
  } = usePaddockStore();
  const [selectedTeam, setSelectedTeam] = useState<TeamPerformance | null>(
    null,
  );

  const currentRace = schedule?.data.find(
    (r) => new Date(`${r.date}T${r.time || "00:00:00Z"}`) > new Date(),
  );
  const currentRaceRound = currentRace ? parseInt(currentRace.round) : 0;
  const currentRaceId = currentRace
    ? `${currentRace.season}-${currentRace.round}`
    : "2026-monaco";

  // Find active H2H for this race
  const h2hCreated = JSON.parse(
    localStorage.getItem("paddock_h2h_created") || "[]",
  );
  const h2hJoined = JSON.parse(
    localStorage.getItem("paddock_h2h_joined") || "[]",
  );
  const activeH2H = [...h2hCreated, ...h2hJoined].find(
    (c) => c.raceRound === currentRaceRound && c.status === "active",
  );

  const currentRaceName = currentRace?.raceName || "Monaco Grand Prix";
  const currentCircuit = currentRace
    ? CIRCUITS.find(
        (c) =>
          c.name.toLowerCase().includes(currentRace.raceName.toLowerCase()) ||
          currentRace.raceName.toLowerCase().includes(c.name.toLowerCase()) ||
          c.country.toLowerCase() ===
            currentRace.Circuit.Location.country.toLowerCase(),
      )
    : CIRCUITS[0];
  const [showCircuitModal, setShowCircuitModal] = useState(false);

  const dynamicQuestions =
    standings?.data && constructorStandings?.data
      ? generateWeeklyQuestions(
          standings.data,
          constructorStandings.data,
          currentRaceName,
        )
      : STATIC_PREDICTION_QUESTIONS;

  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserPrediction[]>(
    stats.predictions,
  );
  const [isLocked, setIsLocked] = useState(stats.predictions.length > 0);
  const [showResults, setShowResults] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState<number[]>([]);
  const [showShareCard, setShowShareCard] = useState(false);
  const [showDOTD, setShowDOTD] = useState(false);

  const dotdPrediction = stats.dotdVotes?.[currentRaceId]?.prediction;

  // --- Auto-Scoring & Locking Logic ---
  useEffect(() => {
    const now = new Date();
    const day = now.getDay(); // 0: Sunday, 6: Saturday
    const hour = now.getHours();

    // 1. Locking Correct Answers (Saturday evening after Qualy)
    if (
      day === 6 &&
      hour >= 16 &&
      lastQualy?.data?.[0] &&
      !stats.lockedAnswers?.[currentRaceId]
    ) {
      const poleDriver =
        `${lastQualy.data[0].Driver?.givenName || ""} ${lastQualy.data[0].Driver?.familyName || ""}`.trim();

      const answers: Record<string, string> = {
        q1: poleDriver,
        q2: "TBD", // Will be updated Sunday
        q3: "Yes",
        q4: "Red Bull",
        q5: "Yes",
      };
      lockCorrectAnswers(currentRaceId, answers);
    }

    // 2. Auto-Scoring (Sunday evening after Race)
    if (
      day === 0 &&
      hour >= 20 &&
      lastResults?.data?.[0] &&
      !stats.scoredRaces?.includes(currentRaceId)
    ) {
      const winner =
        `${lastResults.data[0].Driver?.givenName || ""} ${lastResults.data[0].Driver?.familyName || ""}`.trim();
      const podium = lastResults.data
        .slice(0, 3)
        .map((r) =>
          `${r.Driver?.givenName || ""} ${r.Driver?.familyName || ""}`.trim(),
        );
      const leaderName = standings?.data?.[0]
        ? `${standings.data[0].Driver?.givenName || ""} ${standings.data[0].Driver?.familyName || ""}`.trim()
        : "";

      // Mocking weather code for scoring (in a real app, we'd fetch actual race start weather)
      const mockWeatherCode = 0; // Clear sky
      const weatherResult = scoreWeatherPrediction(
        stats.predictions.find((p) => p.questionId === "q_weather")
          ?.selectedAnswer || "Dry",
        mockWeatherCode,
      );

      const finalAnswers: Record<string, string> = {
        ...(stats.lockedAnswers?.[currentRaceId] || {}),
        q2: winner,
        q5: podium.includes(leaderName) ? "Yes" : "No",
        q_weather: weatherResult
          ? stats.predictions.find((p) => p.questionId === "q_weather")
              ?.selectedAnswer || "Dry"
          : "Dry",
      };

      const points = scorePredictions(stats.predictions, finalAnswers);
      const newUnlocks = markRaceAsScored(
        currentRaceId,
        points,
        currentRaceName,
      );

      // H2H Scoring
      const created = JSON.parse(
        localStorage.getItem("paddock_h2h_created") || "[]",
      );
      const joined = JSON.parse(
        localStorage.getItem("paddock_h2h_joined") || "[]",
      );

      const processH2H = (list: H2HChallenge[], key: string) => {
        let updated = false;
        const newList = list.map((c) => {
          if (c.raceRound === currentRaceRound && c.status === "active") {
            const myScore = scorePredictions(
              c.challenger.userId === stats.userId
                ? c.challenger.predictions
                : c.opponent.predictions,
              finalAnswers,
            );
            const theirScore = scorePredictions(
              c.challenger.userId === stats.userId
                ? c.opponent.predictions
                : c.challenger.predictions,
              finalAnswers,
            );

            c.challenger.score =
              c.challenger.userId === stats.userId ? myScore : theirScore;
            c.opponent.score =
              c.opponent.userId === stats.userId ? myScore : theirScore;

            c.status = "completed";
            if (myScore > theirScore) {
              c.winnerId = stats.userId!;
              updateH2HRecord("win");
              addBonusXP(50);
            } else if (myScore < theirScore) {
              c.winnerId =
                c.challenger.userId === stats.userId
                  ? c.opponent.userId
                  : c.challenger.userId;
              updateH2HRecord("loss");
            } else {
              c.winnerId = "draw";
              updateH2HRecord("draw");
              addBonusXP(25);
            }
            onRevealH2H(c);
            updated = true;
          }
          return c;
        });
        if (updated) localStorage.setItem(key, JSON.stringify(newList));
      };

      processH2H(created, "paddock_h2h_created");
      processH2H(joined, "paddock_h2h_joined");

      if (newUnlocks && newUnlocks.length > 0) {
        setUnlockedArchive(newUnlocks[0]);
        notificationService.sendNotification(
          "New Story Unlocked",
          `🏆 ${newUnlocks[0].title} is now available in your Legends Archive.`,
        );
      }
    }
  }, [
    lastQualy,
    lastResults,
    currentRaceId,
    stats.predictions,
    stats.lockedAnswers,
    stats.scoredRaces,
  ]);

  const handleSelect = (option: string) => {
    if (isLocked) return;
    const newAnswers = [...userAnswers];
    const qId = dynamicQuestions[currentStep].id;
    const existingIdx = newAnswers.findIndex((a) => a.questionId === qId);

    if (existingIdx > -1) {
      newAnswers[existingIdx].selectedAnswer = option;
    } else {
      newAnswers.push({ questionId: qId, selectedAnswer: option });
    }
    setUserAnswers(newAnswers);
  };

  const nextStep = () => {
    if (currentStep < dynamicQuestions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleLockIn = () => {
    savePredictions(userAnswers);
    syncH2HPredictions(currentRaceRound, userAnswers);
    setIsLocked(true);
    setShowDOTD(true);

    // Trigger relevant lesson based on predictions
    const hasSafetyCar = userAnswers.find(
      (a) => a.questionId === "q4" && a.selectedAnswer === "Yes",
    );
    const hasDNF = userAnswers.find(
      (a) => a.questionId === "q3" && a.selectedAnswer === "Yes",
    );

    if (hasSafetyCar) onTriggerLesson({ predictionType: "safety_car" });
    else if (hasDNF) onTriggerLesson({ predictionType: "dnf" });
    else onTriggerLesson({ predictionType: "pole" });
  };

  const handleDOTDPredict = (driverId: string) => {
    saveDOTDPrediction(currentRaceId, driverId);
    setShowDOTD(false);
  };

  const handleSimulateResults = () => {
    setRevealedSteps([]);
    setShowResults(true);

    dynamicQuestions.forEach((_, i) => {
      setTimeout(
        () => {
          setRevealedSteps((prev) => [...prev, i]);
        },
        (i + 1) * 600,
      );
    });
  };

  const getCorrectAnswerForDisplay = (q: PredictionQuestion) => {
    return stats.lockedAnswers?.[currentRaceId]?.[q.id] || "TBD";
  };

  const shareScore = () => {
    const totalPoints = scorePredictions(
      stats.predictions,
      stats.lockedAnswers?.[currentRaceId] || {},
    );
    const text = `🏎️ My Paddock Predictions for ${currentRaceName}: ${totalPoints} Points! #F1 #ThePaddock`;
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  if (showShareCard) {
    const totalPoints = scorePredictions(
      stats.predictions,
      stats.lockedAnswers?.[currentRaceId] || {},
    );
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col gap-6 items-center py-8"
      >
        <div className="bg-card-bg p-8 rounded-[2.5rem] border border-brand/30 w-full max-w-sm shadow-2xl shadow-brand/20 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 f1-gradient" />
          <h3 className="text-brand font-black italic uppercase tracking-widest mb-2">
            Race Card
          </h3>
          <p className="text-xs text-gray-500 uppercase font-bold mb-6">
            {currentRaceName}
          </p>

          <div className="size-32 rounded-full border-4 border-brand/20 mx-auto flex flex-col items-center justify-center mb-6">
            <span className="text-4xl font-black">{totalPoints}</span>
            <span className="text-[10px] font-bold text-gray-500 uppercase">
              Points
            </span>
          </div>

          <div className="space-y-2 mb-8">
            <p className="text-sm font-bold italic">
              "I'm leading the Paddock!"
            </p>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">
              Global Rank: #1,245
            </p>
          </div>

          <div className="flex justify-center gap-4">
            <div className="text-center">
              <p className="text-xl font-black">5</p>
              <p className="text-[8px] text-gray-500 uppercase font-bold">
                Streak
              </p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <p className="text-xl font-black">Top 5%</p>
              <p className="text-[8px] text-gray-500 uppercase font-bold">
                Predictor
              </p>
            </div>
          </div>

          <p className="mt-8 text-[8px] text-gray-500 uppercase font-bold tracking-widest">
            📸 Screenshot this to share on Instagram Stories
          </p>
        </div>

        <div className="w-full flex flex-col gap-3">
          <button
            onClick={shareScore}
            className="w-full bg-white text-black py-4 rounded-full font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <Copy size={18} /> Copy Text Version
          </button>
          <button
            onClick={() => setShowShareCard(false)}
            className="w-full border border-white/10 text-gray-400 py-4 rounded-full font-black uppercase tracking-widest text-sm active:scale-95 transition-all"
          >
            Back to Results
          </button>
        </div>
      </motion.div>
    );
  }

  if (showResults) {
    const displayPredictions = isLocked ? stats.predictions : userAnswers;
    const totalPoints = scorePredictions(
      displayPredictions,
      stats.lockedAnswers?.[currentRaceId] || {},
    );

    // Debrief Team Stories
    const raceWinner = stats.lockedAnswers?.[currentRaceId]?.q2;
    const winnerTeam = Object.values(teamPerformance).find(
      (t) =>
        raceWinner?.toLowerCase().includes(t.name.toLowerCase()) ||
        t.name.toLowerCase().includes(raceWinner?.toLowerCase() || ""),
    );

    // Biggest swing
    const teamsBySwing = Object.values(teamPerformance).sort((a, b) => {
      const swingA =
        a.seasons[2026].totalPoints -
        a.seasons[2025].totalPoints * (a.seasons[2026].raceByRace.length / 24);
      const swingB =
        b.seasons[2026].totalPoints -
        b.seasons[2025].totalPoints * (b.seasons[2026].raceByRace.length / 24);
      return Math.abs(swingB) - Math.abs(swingA);
    });

    // Team with DNF
    const teamsWithDNF = Object.values(teamPerformance).filter(
      (t) => t.seasons[2026].dnfs > 0,
    );

    const debriefTeams = [winnerTeam, teamsBySwing?.[0], teamsWithDNF?.[0]]
      .filter(
        (t, i, self) => t && self.findIndex((tt) => tt?.id === t.id) === i,
      )
      .slice(0, 3);

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center gap-8"
      >
        <PaddyDebrief
          raceName={currentRaceName}
          points={totalPoints}
          onOpenChat={onOpenPaddyChat}
        />

        {/* What If? Strategy Simulator Entry */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full bg-amber-500/10 border border-amber-500/20 rounded-3xl p-6 relative overflow-hidden group cursor-pointer"
          onClick={() => {
            onOpenSimulator(lastResults?.data?.[0]?.Driver.driverId);
          }}
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Zap size={80} className="text-amber-500" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="size-8 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-500">
                <Settings2 size={18} />
              </div>
              <h3 className="text-xs font-black uppercase tracking-widest text-amber-500">
                Strategy Debrief
              </h3>
            </div>
            <h4 className="text-xl font-black italic uppercase mb-2">
              What if{" "}
              {lastResults?.data?.[0]?.Driver.familyName || "the winner"} had
              pitted earlier?
            </h4>
            <p className="text-sm text-zinc-400 leading-relaxed mb-4">
              Run the simulation to see if a different strategy could have
              changed the podium.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-black text-amber-500 uppercase tracking-widest">
              Launch Simulator <ChevronRight size={14} />
            </div>
          </div>
        </motion.div>

        <div className="text-center">
          <h2 className="text-3xl font-black italic uppercase mb-2">
            Race Review
          </h2>
          <div className="inline-flex items-center gap-2 bg-brand/10 px-4 py-2 rounded-full border border-brand/20">
            <Trophy size={16} className="text-brand" />
            <span className="text-brand font-black text-sm">
              +{totalPoints} PADDOCK POINTS
            </span>
          </div>
        </div>

        <h2 className="text-2xl font-black italic uppercase text-center">
          Grand Prix Results
        </h2>

        <div className="w-full space-y-4">
          {dynamicQuestions.map((q, idx) => {
            const userAns = displayPredictions.find(
              (a) => a.questionId === q.id,
            )?.selectedAnswer;
            const correct = getCorrectAnswerForDisplay(q);
            const isCorrect = userAns === correct;
            const isRevealed = revealedSteps.includes(idx);

            return (
              <div key={q.id} className="flip-container h-24">
                <div
                  className={cn("flip-inner h-full", isRevealed && "flipped")}
                >
                  {/* Front: Hidden/Question */}
                  <div className="flip-front h-full bg-card-bg border border-white/5 flex items-center justify-center">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                      Question {idx + 1}
                    </span>
                  </div>

                  {/* Back: Result */}
                  <div
                    className={cn(
                      "flip-back h-full bg-card-bg p-4 border flex items-center gap-4",
                      isCorrect ? "border-emerald-500/30" : "border-brand/30",
                    )}
                  >
                    <div
                      className={cn(
                        "size-10 rounded-full flex items-center justify-center shrink-0",
                        isCorrect
                          ? "bg-emerald-500/20 text-emerald-500"
                          : "bg-brand/20 text-brand",
                      )}
                    >
                      {isCorrect ? (
                        <CheckCircle2 size={20} />
                      ) : (
                        <XCircle size={20} />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] font-bold text-brand uppercase mb-1">
                        {q.category}
                      </p>
                      <p className="text-sm font-bold truncate">{q.question}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Your:{" "}
                        <span
                          className={cn(
                            isCorrect ? "text-emerald-500" : "text-brand",
                          )}
                        >
                          {userAns || "No prediction"}
                        </span>
                        {!isCorrect && (
                          <span className="text-gray-400 ml-2">
                            • Correct: {correct}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Championship Shake-Up Section */}
        <section className="w-full mt-8">
          <ChampionshipShakeUp
            standings={standings?.data || null}
            prevStandings={prevStandings}
            constructorStandings={constructorStandings?.data || null}
            prevConstructorStandings={prevConstructorStandings}
          />
        </section>

        {/* Team Stories Section */}
        {debriefTeams.length > 0 && (
          <section className="w-full mt-8">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 mb-6 text-center">
              Team Stories This Race
            </h3>
            <div className="space-y-6">
              {debriefTeams.map((team) => (
                <TeamPerformanceCard key={team!.id} team={team!} />
              ))}
            </div>
          </section>
        )}

        <div className="w-full flex flex-col gap-3 mt-4">
          <button
            onClick={() => setShowShareCard(true)}
            className="w-full bg-brand text-white py-4 rounded-full font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2"
          >
            <Share2 size={18} /> Share My Score
          </button>
          <button
            onClick={() => onNavigate("home")}
            className="w-full border border-white/10 text-gray-400 py-4 rounded-full font-black uppercase tracking-widest text-sm"
          >
            Back to Home
          </button>
        </div>
      </motion.div>
    );
  }

  if (showDOTD) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col gap-6"
      >
        <DOTDVoting
          drivers={standings?.data || []}
          onVote={handleDOTDPredict}
          initialVote={dotdPrediction}
          title="DOTD Prediction"
          subtitle="Pick your Driver of the Day before Sunday"
        />
        <p className="text-[10px] text-center text-gray-500 uppercase font-bold">
          Worth 10 Bonus Points
        </p>
        <button
          onClick={() => setShowDOTD(false)}
          className="w-full py-4 border border-white/10 text-gray-500 rounded-full font-black uppercase text-[10px] tracking-widest"
        >
          Skip for now
        </button>
      </motion.div>
    );
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!currentRace) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="size-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
          <Flag size={40} className="text-gray-500" />
        </div>
        <h2 className="text-xl font-black italic uppercase mb-2">
          No Active Race
        </h2>
        <p className="text-gray-500 text-sm max-w-[240px]">
          Predictions will open when the next race weekend begins.
        </p>
        <button
          onClick={() => onNavigate("home")}
          className="mt-8 text-brand font-black uppercase text-xs tracking-widest"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const currentQuestion = dynamicQuestions[currentStep];
  const selectedAnswer = userAnswers.find(
    (a) => a.questionId === currentQuestion.id,
  )?.selectedAnswer;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-6"
    >
      <div className="flex justify-between items-end">
        <h2 className="text-2xl font-black italic uppercase">Predictions</h2>
        <span className="text-brand font-black text-xs uppercase tracking-widest">
          {currentStep + 1} of {dynamicQuestions.length}
        </span>
      </div>

      <PaddyBriefing raceName={currentRaceName} onOpenChat={onOpenPaddyChat} />

      {activeH2H && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-600/10 border border-red-600/30 rounded-2xl p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-red-600/20 flex items-center justify-center text-red-600">
              <Swords size={20} />
            </div>
            <div>
              <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">
                Active Battle
              </p>
              <p className="text-xs font-bold text-white">
                vs{" "}
                {activeH2H.challenger.userId === stats.userId
                  ? activeH2H.opponent.displayName
                  : activeH2H.challenger.displayName}
              </p>
            </div>
          </div>
          <div className="text-[8px] font-black text-white uppercase tracking-widest bg-red-600 px-2 py-1 rounded">
            {isLocked ? "Locked In" : "Pending"}
          </div>
        </motion.div>
      )}

      {currentCircuit && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            onClick={() => setShowCircuitModal(true)}
            className="bg-card-bg border border-white/5 rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:border-brand/30 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-brand/10 flex items-center justify-center text-brand">
                <Zap size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
                  Circuit DNA
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white">
                    {currentCircuit.dnaStats.overtakingDifficulty}/10 Difficulty
                  </span>
                </div>
              </div>
            </div>
            <div className="text-[8px] font-black text-brand uppercase tracking-widest border border-brand/30 px-2 py-1 rounded">
              View Guide
            </div>
          </div>

          <div
            onClick={() => {
              onOpenSimulator(undefined);
            }}
            className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:border-amber-500/50 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-500">
                <Settings2 size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest">
                  Strategy Lab
                </p>
                <p className="text-xs font-bold text-white">Build a Strategy</p>
              </div>
            </div>
            <div className="text-[8px] font-black text-amber-500 uppercase tracking-widest border border-amber-500/30 px-2 py-1 rounded">
              Simulate
            </div>
          </div>
        </div>
      )}

      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-brand"
          animate={{
            width: `${((currentStep + 1) / dynamicQuestions.length) * 100}%`,
          }}
        />
      </div>

      <div className="relative overflow-hidden min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="bg-card-bg rounded-2xl p-6 border border-brand/20 shadow-xl shadow-brand/5">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-bold text-brand uppercase tracking-widest">
                  {currentQuestion.category}
                </span>
                {currentQuestion.isBonus && (
                  <Zap size={12} className="text-yellow-500 fill-yellow-500" />
                )}
              </div>
              <h3 className="text-xl font-black mb-2 italic">
                {renderTextWithGlossary(
                  currentQuestion.question,
                  onOpenGlossary,
                )}
              </h3>
              {currentQuestion.isBonus && (
                <p className="text-[10px] font-bold text-yellow-500 uppercase tracking-widest mb-6">
                  +15 Bonus Points
                </p>
              )}
              <div className="grid grid-cols-1 gap-3">
                {currentQuestion.options.map((opt) => {
                  const isSelected = selectedAnswer === opt;
                  return (
                    <div key={opt} className="flex items-center gap-2">
                      <button
                        disabled={isLocked}
                        onClick={() => handleSelect(opt)}
                        className={cn(
                          "flex-1 flex items-center justify-between p-4 rounded-xl font-bold transition-all border-2",
                          isSelected
                            ? "bg-brand border-brand text-white"
                            : "bg-white/5 border-transparent text-gray-400 hover:border-white/20",
                        )}
                      >
                        <div className="flex flex-col items-start">
                          <span className="text-sm">{opt}</span>
                          {(currentQuestion.id === "q1" ||
                            currentQuestion.id === "q2") &&
                            standings?.data && (
                              <span
                                className={cn(
                                  "text-[9px] font-black uppercase tracking-widest mt-0.5",
                                  isSelected
                                    ? "text-white/60"
                                    : "text-gray-500",
                                )}
                              >
                                {(() => {
                                  const driver = standings.data.find(
                                    (d) =>
                                      `${d.Driver.givenName} ${d.Driver.familyName}` ===
                                      opt,
                                  );
                                  return driver
                                    ? `P${driver.position} — ${driver.points} pts`
                                    : "";
                                })()}
                              </span>
                            )}
                        </div>
                        {isSelected && <CheckCircle2 size={18} />}
                      </button>
                      {/* Performance Card Trigger */}
                      {Object.values(teamPerformance).find(
                        (t) =>
                          t.name.toLowerCase().includes(opt.toLowerCase()) ||
                          opt.toLowerCase().includes(t.name.toLowerCase()),
                      ) && (
                        <button
                          onClick={() => {
                            const team = Object.values(teamPerformance).find(
                              (t) =>
                                t.name
                                  .toLowerCase()
                                  .includes(opt.toLowerCase()) ||
                                opt
                                  .toLowerCase()
                                  .includes(t.name.toLowerCase()),
                            );
                            if (team) setSelectedTeam(team);
                          }}
                          className="size-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 hover:text-brand transition-colors"
                        >
                          <BarChart3 size={18} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex gap-4">
        {currentStep > 0 && !isLocked && (
          <button
            onClick={prevStep}
            className="flex-1 border border-white/10 text-white font-black py-4 rounded-full transition-all active:scale-95 uppercase text-xs tracking-widest"
          >
            Back
          </button>
        )}

        {currentStep < dynamicQuestions.length - 1 && !isLocked && (
          <button
            onClick={nextStep}
            disabled={!selectedAnswer}
            className={cn(
              "flex-[2] py-4 rounded-full font-black uppercase text-xs tracking-widest transition-all active:scale-95",
              selectedAnswer
                ? "bg-white text-black"
                : "bg-white/5 text-gray-500 cursor-not-allowed",
            )}
          >
            Next Question
          </button>
        )}

        {currentStep === dynamicQuestions.length - 1 && !isLocked && (
          <button
            onClick={handleLockIn}
            disabled={!selectedAnswer}
            className={cn(
              "flex-[2] py-4 rounded-full font-black uppercase text-xs tracking-widest transition-all active:scale-95 shadow-xl shadow-brand/20",
              selectedAnswer
                ? "bg-brand text-white"
                : "bg-white/5 text-gray-500 cursor-not-allowed",
            )}
          >
            <Lock size={16} className="inline mr-2" /> Lock In
          </button>
        )}
      </div>

      {isLocked && !showResults && (
        <div className="flex flex-col gap-4">
          <PaddyReaction
            predictions={userAnswers}
            onOpenChat={onOpenPaddyChat}
          />

          {/* Did You Know Micro-card */}
          {currentCircuit && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-brand/10 border border-brand/20 rounded-2xl p-5"
            >
              <div className="flex items-center gap-2 mb-2">
                <Info size={14} className="text-brand" />
                <span className="text-[10px] font-black text-brand uppercase tracking-widest">
                  Did You Know?
                </span>
              </div>
              <p className="text-xs text-white italic leading-relaxed">
                {userAnswers.some((a) =>
                  a.selectedAnswer.toLowerCase().includes("safety car"),
                )
                  ? `Good call on the Safety Car — ${currentCircuit.name} has a ${currentCircuit.dnaStats.safetyCar5YearAvg}% historical probability.`
                  : currentCircuit.fastFact}
              </p>
            </motion.div>
          )}

          <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl text-center">
            <p className="text-emerald-500 text-xs font-bold uppercase tracking-widest">
              Predictions Locked
            </p>
            <p className="text-gray-400 text-[10px] mt-1">
              Results will be available after the race
            </p>
          </div>
          <button
            onClick={() => setShowResults(true)}
            className="w-full bg-white text-brand font-black py-4 rounded-full transition-all active:scale-95 uppercase text-sm tracking-widest"
          >
            View My Predictions
          </button>
          <button
            onClick={handleSimulateResults}
            className="w-full border border-brand/50 text-brand font-black py-4 rounded-full transition-all active:scale-95 uppercase text-sm tracking-widest"
          >
            Simulate Race End
          </button>
        </div>
      )}

      <AnimatePresence>
        {selectedTeam && (
          <div
            className="fixed inset-0 z-[300] flex items-end justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedTeam(null)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-md bg-dark-bg border border-white/10 rounded-t-[2.5rem] p-6 pb-12 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-12 h-1.5 bg-white/10 rounded-full mx-auto mb-8" />
              <TeamPerformanceCard team={selectedTeam} />
              <button
                onClick={() => setSelectedTeam(null)}
                className="mt-8 w-full py-4 bg-white/5 border border-white/10 rounded-full text-xs font-black uppercase tracking-widest text-gray-500"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCircuitModal && currentCircuit && (
          <div
            className="fixed inset-0 z-[300] flex items-end justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowCircuitModal(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-md bg-dark-bg border border-white/10 rounded-t-[2.5rem] p-6 pb-12 shadow-2xl overflow-y-auto max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-12 h-1.5 bg-white/10 rounded-full mx-auto mb-8" />
              <CircuitDNACard
                circuit={currentCircuit}
                onUnlock={unlockCircuit}
              />
              <button
                onClick={() => setShowCircuitModal(false)}
                className="mt-8 w-full py-4 bg-white/5 border border-white/10 rounded-full text-xs font-black uppercase tracking-widest text-gray-500"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const LeaderboardScreen = ({
  onNavigate,
  onTriggerLesson,
  standings,
  constructorStandings,
  prevStandings,
  prevConstructorStandings,
  schedule,
  teamPerformance,
  onViewTeamComparison,
  favoriteDriverId,
  onFavoriteDriverChange,
}: {
  onNavigate: (tab: string) => void;
  onTriggerLesson: (conditions: any) => void;
  standings: ErgastDriverStanding[] | null;
  constructorStandings: any[] | null;
  prevStandings: ErgastDriverStanding[] | null;
  prevConstructorStandings: any[] | null;
  schedule: { data: ErgastRace[]; lastUpdated: number } | null;
  teamPerformance: Record<string, TeamPerformance>;
  onViewTeamComparison: (teamId: string) => void;
  favoriteDriverId?: string;
  onFavoriteDriverChange: (driverId: string | null) => void;
}) => {
  const [activeTab, setActiveTab] = useState<"global" | "h2h">("global");
  const lastRace = schedule?.data
    .filter((r) => new Date(`${r.date}T${r.time || "00:00:00Z"}`) < new Date())
    .pop();
  const upcomingRaces =
    schedule?.data.filter(
      (r) => new Date(`${r.date}T${r.time || "00:00:00Z"}`) > new Date(),
    ) || [];

  return (
    <div className="flex flex-col h-full">
      <div
        key="leaderboard-tabs"
        className="flex gap-6 mb-6 border-b border-white/5"
      >
        <button
          onClick={() => setActiveTab("global")}
          className={cn(
            "pb-3 text-[10px] font-black uppercase tracking-[2px] transition-all",
            activeTab === "global"
              ? "text-brand border-b-2 border-brand"
              : "text-gray-500",
          )}
        >
          Global
        </button>
        <button
          onClick={() => setActiveTab("h2h")}
          className={cn(
            "pb-3 text-[10px] font-black uppercase tracking-[2px] transition-all",
            activeTab === "h2h"
              ? "text-brand border-b-2 border-brand"
              : "text-gray-500",
          )}
        >
          H2H Battles
        </button>
      </div>

      {activeTab === "global" ? (
        <F1Standings
          driverStandings={standings}
          constructorStandings={constructorStandings}
          prevDriverStandings={prevStandings}
          prevConstructorStandings={prevConstructorStandings}
          lastRace={
            lastRace
              ? { round: lastRace.round, raceName: lastRace.raceName }
              : undefined
          }
          teamPerformance={teamPerformance}
          onNavigateToConstructor={(id) => {}}
          onViewTeamComparison={onViewTeamComparison}
          favoriteDriverId={favoriteDriverId}
          onFavoriteDriverChange={onFavoriteDriverChange}
        />
      ) : (
        <H2HScreen
          upcomingRaces={upcomingRaces.slice(0, 3).map((r) => ({
            id: r.Circuit.circuitId,
            name: r.raceName,
            location: r.Circuit.Location.locality,
            date: r.date,
            round: parseInt(r.round),
            flag: "🏁",
          }))}
          onPredict={() => onNavigate("predict")}
        />
      )}
    </div>
  );
};

import { updateFoundingSeasonArchive } from "./services/archiveService";

const RaceScreen = lazy(() => import("./components/RaceScreen"));

const ProfileScreen = ({
  onOpenGlossary,
  loading,
  onOpenSchool,
  onTriggerLesson,
}: {
  onOpenGlossary: (term: string) => void;
  loading: boolean;
  onOpenSchool: () => void;
  onTriggerLesson: (conditions: any) => void;
}) => {
  const {
    stats,
    updateNotificationSettings,
    saveDriverCard,
    updateFavoriteTeam,
  } = usePaddockStore();
  const [activeSubTab, setActiveSubTab] = useState<"stats" | "pu" | "dotd">(
    "stats",
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStatus, setGenerationStatus] = useState("");
  const [stopwatch, setStopwatch] = useState(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showTeamPicker, setShowTeamPicker] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isGenerating) {
      interval = setInterval(() => {
        setStopwatch((prev) => prev + 0.1);
      }, 100);
    } else {
      setStopwatch(0);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const statusMessages = [
    "Fitting your helmet...",
    "Adjusting your visor...",
    "Fire up the engine...",
    "You're on the grid.",
  ];

  useEffect(() => {
    let interval: any;
    if (isGenerating) {
      let index = 0;
      setGenerationStatus(statusMessages[0]);
      interval = setInterval(() => {
        index = (index + 1) % statusMessages.length;
        setGenerationStatus(statusMessages[index]);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateDriverCard = async () => {
    if (!previewUrl || !stats.favoriteTeam) return;

    // Check cooldown
    const now = Date.now();
    const lastRegen = stats.lastRegenerationTimestamp || 0;
    const cooldown = 24 * 60 * 60 * 1000;
    if (now - lastRegen < cooldown) {
      const hoursLeft = Math.ceil(
        (cooldown - (now - lastRegen)) / (60 * 60 * 1000),
      );
      alert(`Regeneration on cooldown. Try again in ${hoursLeft} hours.`);
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch("/api/vmodel/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          version:
            "a3c8d261fd14126eececf9812b52b40811e9ed557ccc5706452888cdeeebc0b6",
          input: {
            swap_image: previewUrl,
            target_image:
              TEAM_TEMPLATES[stats.favoriteTeam] || TEAM_TEMPLATES.ferrari,
            disable_safety_checker: false,
          },
        }),
      });

      const taskData = await response.json();
      if (!taskData.id) throw new Error("Failed to create task");

      // Poll
      const poll = async () => {
        try {
          const statusRes = await fetch(`/api/vmodel/status/${taskData.id}`);
          const statusData = await statusRes.json();

          if (statusData.status === "succeeded") {
            saveDriverCard(statusData.output);
            setIsGenerating(false);
            setPreviewUrl(null);
          } else if (statusData.status === "failed") {
            throw new Error("Task failed");
          } else {
            setTimeout(poll, 2000);
          }
        } catch (err) {
          console.error(err);
          setIsGenerating(false);
          alert("Polling failed. Please check your connection.");
        }
      };

      poll();
    } catch (error) {
      console.error(error);
      alert("Failed to generate driver card. Please try again.");
      setIsGenerating(false);
    }
  };

  const handleShare = async () => {
    if (!stats.driverCardUrl) return;
    const team =
      F1_TEAMS.find((t) => t.id === stats.favoriteTeam)?.name || "a team";
    const shareData = {
      title: "The Paddock Driver Card",
      text: `I'm racing for ${team} on The Paddock 🏁`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error(err);
      }
    } else {
      navigator.clipboard.writeText(stats.driverCardUrl);
      alert("Link copied — paste it anywhere!");
    }
  };

  // --- Progression Logic ---
  const getTier = (points: number) => {
    if (points <= 100)
      return { name: "Rookie", color: "bg-gray-500", next: 101, min: 0 };
    if (points <= 300)
      return { name: "Engineer", color: "bg-blue-500", next: 301, min: 101 };
    if (points <= 600)
      return {
        name: "Strategist",
        color: "bg-purple-500",
        next: 601,
        min: 301,
      };
    if (points <= 1000)
      return {
        name: "Race Director",
        color: "bg-yellow-500",
        next: 1001,
        min: 601,
      };
    return {
      name: "Constructor",
      color: "bg-brand animate-badge-glow",
      next: points,
      min: 1001,
    };
  };

  const currentTier = getTier(stats.totalPoints);
  const progress =
    currentTier.name === "Constructor"
      ? 100
      : ((stats.totalPoints - currentTier.min) /
          (currentTier.next - currentTier.min)) *
        100;

  // --- Stats Calculation ---
  const totalPredictions = stats.history.reduce(
    (acc, h) => acc + (h.predictions?.length || 0),
    0,
  );
  const correctPredictions = stats.history.reduce(
    (acc, h) => acc + h.points / 10,
    0,
  );
  const accuracy =
    totalPredictions > 0
      ? Math.round((correctPredictions / totalPredictions) * 100)
      : 0;

  const bestScore =
    stats.history.length > 0
      ? Math.max(...stats.history.map((h) => h.points))
      : 0;
  const rumourAccuracy = stats.sillySeasonStats?.totalVotes
    ? Math.round(
        (stats.sillySeasonStats.correctVotes /
          stats.sillySeasonStats.totalVotes) *
          100,
      )
    : 0;

  // Longest streak calculation from history
  const longestStreak = stats.history.reduce(
    (acc, h) => {
      if (h.points > 0) {
        acc.current++;
        acc.max = Math.max(acc.max, acc.current);
      } else {
        acc.current = 0;
      }
      return acc;
    },
    { current: 0, max: 0 },
  ).max;

  // --- Achievements Logic ---
  const achievements = [
    {
      id: "first_blood",
      name: "First Blood",
      desc: "First prediction made",
      unlocked: stats.history.length > 0 || stats.predictions.length > 0,
      icon: <Zap size={16} />,
    },
    {
      id: "perfect_lap",
      name: "Perfect Lap",
      desc: "5/5 correct in one race",
      unlocked: stats.history.some((h) => h.points === 50),
      icon: <Trophy size={16} />,
    },
    {
      id: "strategist",
      name: "Strategist",
      desc: "Predict Safety Car 3x correctly",
      unlocked:
        stats.history.filter((h) => {
          const scPred = h.predictions?.find((p) => p.questionId === "q3");
          const q = STATIC_PREDICTION_QUESTIONS.find((pq) => pq.id === "q3");
          return scPred && scPred.selectedAnswer === q?.correctAnswer;
        }).length >= 3,
      icon: <Target size={16} />,
    },
    {
      id: "hat_trick",
      name: "Hat Trick",
      desc: "3 race wins predicted correctly",
      unlocked:
        stats.history.filter((h) => {
          const winPred = h.predictions?.find((p) => p.questionId === "q2");
          const q = STATIC_PREDICTION_QUESTIONS.find((pq) => pq.id === "q2");
          return winPred && winPred.selectedAnswer === q?.correctAnswer;
        }).length >= 3,
      icon: <CheckCircle2 size={16} />,
    },
    {
      id: "meteorologist",
      name: "Meteorologist",
      desc: "Predict weather correctly 3x",
      unlocked:
        stats.history.filter((h) => {
          const weatherPred = h.predictions?.find(
            (p) => p.questionId === "q_weather",
          );
          const q = STATIC_PREDICTION_QUESTIONS.find(
            (pq) => pq.id === "q_weather",
          );
          return weatherPred && weatherPred.selectedAnswer === q?.correctAnswer;
        }).length >= 3,
      icon: <CloudRain size={16} />,
    },
    {
      id: "rain_master",
      name: "Rain Master",
      desc: "Score points in a 'Full Wet' race",
      unlocked: stats.history.some((h) => {
        const weatherAns = h.predictions?.find(
          (p) => p.questionId === "q_weather",
        );
        return weatherAns?.selectedAnswer === "Full Wet" && h.points > 0;
      }),
      icon: <CloudLightning size={16} />,
    },
    {
      id: "world_traveller",
      name: "World Traveller",
      desc: "View all 24 circuit DNA cards",
      unlocked: stats.viewedCircuits?.length === CIRCUITS.length,
      icon: <Globe size={16} />,
    },
    {
      id: "student_driver",
      name: "Student Driver",
      desc: "Complete your first lesson",
      unlocked: (stats.schoolProgress?.completedLessonIds.length || 0) >= 1,
      icon: <BookOpen size={16} />,
    },
    {
      id: "race_engineer",
      name: "Race Engineer",
      desc: "Complete 10 strategy lessons",
      unlocked:
        (stats.schoolProgress?.completedLessonIds.filter(
          (id) => LESSONS.find((l) => l.id === id)?.category === "strategy",
        ).length || 0) >= 10,
      icon: <Zap size={16} />,
    },
    {
      id: "tyre_whisperer",
      name: "Tyre Whisperer",
      desc: "Complete all tyre lessons",
      unlocked:
        (stats.schoolProgress?.completedLessonIds.filter(
          (id) => LESSONS.find((l) => l.id === id)?.category === "tyres",
        ).length || 0) >= LESSONS.filter((l) => l.category === "tyres").length,
      icon: <Sparkles size={16} />,
    },
    {
      id: "f1_encyclopedia",
      name: "F1 Encyclopedia",
      desc: "Complete 40 lessons",
      unlocked: (stats.schoolProgress?.completedLessonIds.length || 0) >= 40,
      icon: <GraduationCap size={16} />,
    },
    {
      id: "bingo_rookie",
      name: "Bingo Rookie",
      desc: "Complete your first bingo card",
      unlocked: Object.keys(stats.bingoHistory || {}).length > 0,
      icon: <Gamepad2 size={16} />,
    },
    {
      id: "line_drive",
      name: "Line Drive",
      desc: "Complete your first bingo line",
      unlocked: Object.values(stats.bingoHistory || {}).some(
        (c) => c.linesCompleted.length > 0,
      ),
      icon: <Zap size={16} className="text-yellow-400" />,
    },
    {
      id: "full_house_hero",
      name: "Full House Hero",
      desc: "Complete a full bingo house",
      unlocked: Object.values(stats.bingoHistory || {}).some(
        (c) => c.fullHouse,
      ),
      icon: <Trophy size={16} className="text-brand" />,
    },
    {
      id: "legendary_call",
      name: "Legendary Call",
      desc: "Mark a legendary bingo event",
      unlocked: Object.values(stats.bingoHistory || {}).some((c) =>
        c.card.some((row, r) =>
          row.some(
            (cell, col) => c.marked[r][col] && cell.probability === "very_low",
          ),
        ),
      ),
      icon: <Sparkles size={16} className="text-purple-500" />,
    },
    {
      id: "paddy_first_contact",
      name: "First Contact",
      desc: "First Paddy interaction",
      unlocked: localStorage.getItem("paddock_paddy_first_contact") === "true",
      icon: <MessageSquare size={16} className="text-brand" />,
    },
    {
      id: "paddy_pit_wall",
      name: "Pit Wall",
      desc: "Use Ask Paddy 10 times",
      unlocked:
        parseInt(localStorage.getItem("paddock_paddy_total_calls") || "0") >=
        10,
      icon: <Gamepad2 size={16} className="text-brand" />,
    },
    {
      id: "paddy_he_agreed",
      name: "He Agreed",
      desc: "Paddy backed your winning pick",
      unlocked:
        JSON.parse(
          localStorage.getItem("paddock_paddy_agreements") || '{"agreed":0}',
        ).agreed > 0,
      icon: <CheckCircle2 size={16} className="text-emerald-500" />,
    },
    {
      id: "paddy_proved_wrong",
      name: "Proved Him Wrong",
      desc: "Won despite Paddy's doubt",
      unlocked:
        JSON.parse(
          localStorage.getItem("paddock_paddy_agreements") ||
            '{"proved_wrong":0}',
        ).proved_wrong > 0,
      icon: (
        <Trophy
          size={16}
          className="text-brand shadow-[0_0_10px_rgba(232,0,45,0.5)]"
        />
      ),
    },
    {
      id: "strategy_rookie",
      name: "Strategy Rookie",
      desc: "Run your first strategy simulation",
      unlocked:
        JSON.parse(
          localStorage.getItem("paddock_strategy_stats") ||
            '{"simulationsRun":0}',
        ).simulationsRun > 0,
      icon: <Settings2 size={16} className="text-amber-500" />,
    },
    {
      id: "master_strategist",
      name: "Master Strategist",
      desc: "Beat the real team's result in a simulation",
      unlocked:
        JSON.parse(
          localStorage.getItem("paddock_strategy_stats") ||
            '{"strategiesBetterThanTeam":0}',
        ).strategiesBetterThanTeam > 0,
      icon: <Trophy size={16} className="text-amber-500" />,
    },
    {
      id: "undercut_king",
      name: "Undercut King",
      desc: "Gain 3+ positions in a simulation",
      unlocked:
        JSON.parse(
          localStorage.getItem("paddock_strategy_stats") ||
            '{"avgPositionsGained":0}',
        ).avgPositionsGained >= 3,
      icon: <Zap size={16} className="text-amber-500" />,
    },
    {
      id: "tyre_whisperer_pro",
      name: "Tyre Whisperer Pro",
      desc: "Finish a simulation with >20% tyre life",
      unlocked:
        JSON.parse(
          localStorage.getItem("paddock_strategy_stats") ||
            '{"bestTyreLife":0}',
        ).bestTyreLife > 20,
      icon: <Sparkles size={16} className="text-amber-500" />,
    },
    {
      id: "paddock_pass",
      name: "Paddock Pass",
      desc: "Cast your first rumour vote",
      unlocked: (stats.sillySeasonStats?.totalVotes || 0) >= 1,
      icon: <Info size={16} />,
    },
    {
      id: "rumour_mill",
      name: "Rumour Mill",
      desc: "Cast 10 rumour votes",
      unlocked: (stats.sillySeasonStats?.totalVotes || 0) >= 10,
      icon: <RotateCcw size={16} />,
    },
    {
      id: "inside_source",
      name: "Inside Source",
      desc: "Get 5 rumours correct",
      unlocked: (stats.sillySeasonStats?.correctVotes || 0) >= 5,
      icon: <CheckCircle2 size={16} />,
    },
    {
      id: "contrarian",
      name: "Contrarian",
      desc: "Vote against community and win",
      unlocked: (stats.sillySeasonStats?.contrarian || 0) >= 1,
      icon: <Flame size={16} />,
    },
    {
      id: "silly_season_pro",
      name: "Silly Season Pro",
      desc: "Earn 100 XP from rumours",
      unlocked: (stats.sillySeasonStats?.xpEarned || 0) >= 100,
      icon: <Award size={16} />,
    },
  ];

  const chartData = {
    labels: [...stats.history]
      .reverse()
      .map((h) => h.raceName.replace(" GP", "")),
    datasets: [
      {
        fill: true,
        label: "Points",
        data: [...stats.history].reverse().map((h) => h.points),
        borderColor: "#E8002D",
        backgroundColor: "rgba(232, 0, 45, 0.1)",
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { display: false },
      x: {
        grid: { display: false },
        ticks: { color: "#555", font: { size: 10, weight: "bold" as const } },
      },
    },
  };

  if (loading) {
    return (
      <div className="space-y-6 flex flex-col items-center">
        <Skeleton className="size-24 rounded-full" />
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-4 w-48" />
        <div className="grid grid-cols-2 gap-4 w-full mt-8">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
        <Skeleton className="h-48 w-full mt-4" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col items-center gap-4 py-4">
        <div className="relative">
          <div className="size-24 rounded-full border-4 border-brand p-1">
            <div className="w-full h-full rounded-full bg-card-bg flex items-center justify-center overflow-hidden">
              {stats.driverCardUrl ? (
                <img
                  src={stats.driverCardUrl}
                  alt="Driver"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <User size={48} className="text-gray-600" />
              )}
            </div>
          </div>
          <div
            className={cn(
              "absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg",
              currentTier.color,
            )}
          >
            {currentTier.name}
          </div>
        </div>

        {/* Driver Card Generator UI */}
        {!stats.driverCardUrl && !previewUrl && (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="text-[10px] font-black uppercase tracking-widest text-brand hover:text-brand/80 transition-colors"
          >
            Upload Your Photo
          </button>
        )}

        {previewUrl && (
          <div className="flex flex-col items-center gap-3">
            <div className="size-24 rounded-full border-4 border-brand p-1 overflow-hidden">
              <img
                src={previewUrl}
                alt="Preview"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <button
              onClick={generateDriverCard}
              className="bg-brand text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-brand/20"
            >
              Confirm & Generate
            </button>
          </div>
        )}

        {/* Paddock School Hub Entry */}
        <section
          className="w-full max-w-[300px] bg-brand/10 border border-brand/20 rounded-2xl p-5 relative overflow-hidden group cursor-pointer"
          onClick={onOpenSchool}
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <GraduationCap size={80} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-xl bg-brand/10 flex items-center justify-center text-brand">
                  <BookOpen size={18} />
                </div>
                <h3 className="text-xs font-black uppercase tracking-widest">
                  Paddock School
                </h3>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xl font-black italic text-brand">
                  {Math.round(
                    ((stats.schoolProgress?.completedLessonIds.length || 0) /
                      LESSONS.length) *
                      100,
                  )}
                  %
                </span>
                <ChevronRight size={16} className="text-brand" />
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-[80%]">
              Master race strategy, regulations, and technical knowledge.
            </p>
          </div>
        </section>

        {/* Bingo Stats */}
        <div className="grid grid-cols-2 gap-4 w-full">
          <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">
              Bingo XP
            </p>
            <p className="text-xl font-black italic uppercase">
              {stats.bingoXP || 0}
            </p>
          </div>
          <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">
              Cards Played
            </p>
            <p className="text-xl font-black italic uppercase">
              {Object.keys(stats.bingoHistory || {}).length}
            </p>
          </div>
        </div>

        {stats.driverCardUrl && (
          <div className="flex flex-col items-center gap-6 w-full">
            <DriverCard
              imageUrl={stats.driverCardUrl}
              teamId={stats.favoriteTeam || "ferrari"}
              username="SpeedsterX"
              tier={currentTier.name}
              points={stats.totalPoints}
              userId={stats.favoriteTeam || "0"}
              stats={stats}
            />
            <div className="flex flex-col items-center gap-3 w-full">
              <button
                onClick={handleShare}
                className="w-full max-w-[300px] bg-brand text-white py-4 rounded-full font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-lg shadow-brand/20"
              >
                <Share2 size={16} /> Share My Driver Card
              </button>
              <button
                onClick={() => setShowTeamPicker(true)}
                className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
              >
                Change team / Regenerate
              </button>
            </div>
          </div>
        )}

        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handlePhotoUpload}
        />

        <div className="text-center mt-2">
          <h2 className="text-2xl font-black italic uppercase">SpeedsterX</h2>
          <div className="flex flex-col items-center gap-2 mt-2">
            <div className="w-48 h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className={cn("h-full", currentTier.color.split(" ")[0])}
              />
            </div>
            <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">
              {currentTier.name === "Constructor"
                ? "MAX TIER REACHED"
                : `${Math.round(currentTier.next - stats.totalPoints)} PTS TO ${getTier(currentTier.next).name}`}
            </p>
          </div>
        </div>
      </div>

      <div className="flex bg-white/5 p-1 rounded-xl mb-6">
        <button
          onClick={() => setActiveSubTab("stats")}
          className={cn(
            "flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
            activeSubTab === "stats"
              ? "bg-brand text-white shadow-lg"
              : "text-gray-500",
          )}
        >
          Stats
        </button>
        <button
          onClick={() => setActiveSubTab("strategy")}
          className={cn(
            "flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
            activeSubTab === "strategy"
              ? "bg-brand text-white shadow-lg"
              : "text-gray-500",
          )}
        >
          Strategy
        </button>
        <button
          onClick={() => setActiveSubTab("pu")}
          className={cn(
            "flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
            activeSubTab === "pu"
              ? "bg-brand text-white shadow-lg"
              : "text-gray-500",
          )}
        >
          PU
        </button>
        <button
          onClick={() => setActiveSubTab("dotd")}
          className={cn(
            "flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
            activeSubTab === "dotd"
              ? "bg-brand text-white shadow-lg"
              : "text-gray-500",
          )}
        >
          DOTD
        </button>
      </div>

      {activeSubTab === "stats" ? (
        <>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card-bg p-5 rounded-2xl border border-white/5">
              <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">
                Accuracy
              </p>
              <p className="text-2xl font-black">{accuracy}%</p>
            </div>
            <div className="bg-card-bg p-5 rounded-2xl border border-white/5">
              <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">
                Rumours
              </p>
              <p className="text-2xl font-black">{rumourAccuracy}% 🗞️</p>
            </div>
            <div className="bg-card-bg p-5 rounded-2xl border border-white/5">
              <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">
                Total Points
              </p>
              <p className="text-2xl font-black">
                {stats.totalPoints.toLocaleString()}
              </p>
            </div>
            <div className="bg-card-bg p-5 rounded-2xl border border-white/5">
              <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">
                Max Streak
              </p>
              <p className="text-2xl font-black">{longestStreak}🔥</p>
            </div>
          </div>

          <section className="bg-card-bg p-5 rounded-2xl border border-white/5">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">
              Achievements
            </h3>
            <div className="grid grid-cols-4 gap-3">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className="flex flex-col items-center gap-2 group relative"
                >
                  <div
                    className={cn(
                      "size-12 rounded-xl flex items-center justify-center transition-all duration-300 border",
                      ach.unlocked
                        ? "bg-brand/20 border-brand text-brand shadow-lg shadow-brand/10"
                        : "bg-white/5 border-white/5 text-gray-700 grayscale",
                    )}
                  >
                    {ach.icon}
                  </div>
                  <span
                    className={cn(
                      "text-[8px] font-black uppercase text-center leading-tight",
                      ach.unlocked ? "text-white" : "text-gray-700",
                    )}
                  >
                    {ach.name}
                  </span>

                  {/* Tooltip */}
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black border border-white/10 p-2 rounded text-[9px] w-24 text-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                    {ach.desc}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-card-bg p-5 rounded-2xl border border-white/5">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">
              Performance Trend
            </h3>
            <div className="h-40">
              <Line data={chartData} options={chartOptions} />
            </div>
          </section>
        </>
      ) : activeSubTab === "strategy" ? (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-4">
            {(() => {
              const stratStats = safeGet<any>(STORAGE_KEYS.STRATEGY_STATS, {
                simulationsRun: 0,
                strategiesBetterThanTeam: 0,
                strategiesMatchedTeam: 0,
                avgPositionsGained: 0,
              });
              return (
                <>
                  <div className="bg-card-bg p-5 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">
                      Sims Run
                    </p>
                    <p className="text-2xl font-black">
                      {stratStats.simulationsRun}
                    </p>
                  </div>
                  <div className="bg-card-bg p-5 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">
                      Better Than Team
                    </p>
                    <p className="text-2xl font-black">
                      {stratStats.strategiesBetterThanTeam}
                    </p>
                  </div>
                  <div className="bg-card-bg p-5 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">
                      Matched Team
                    </p>
                    <p className="text-2xl font-black">
                      {stratStats.strategiesMatchedTeam}
                    </p>
                  </div>
                  <div className="bg-card-bg p-5 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">
                      Avg Gain
                    </p>
                    <p className="text-2xl font-black">
                      +{stratStats.avgPositionsGained.toFixed(1)}
                    </p>
                  </div>
                </>
              );
            })()}
          </div>
          <section className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4 text-amber-500">
              <Zap size={16} />
              <h3 className="text-xs font-black uppercase tracking-widest">
                Strategy Insight
              </h3>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed italic">
              "Your simulations show a preference for aggressive undercuts.
              While risky, they've gained you an average of 2.4 positions per
              race."
            </p>
          </section>
        </div>
      ) : activeSubTab === "pu" ? (
        <section className="bg-card-bg rounded-2xl border border-white/5 overflow-hidden">
          <div className="bg-white/5 px-5 py-3 border-b border-white/5 flex justify-between items-center">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-brand">
              PU Pecking Order
            </h3>
            <span className="text-[8px] text-gray-500 uppercase font-bold">
              2026 Regulations
            </span>
          </div>
          <div className="divide-y divide-white/5">
            {PU_STATS.map((pu) => (
              <div
                key={pu.manufacturer}
                className="p-5 flex items-center justify-between group hover:bg-white/5 transition-colors"
              >
                <div className="flex flex-col">
                  <span className="text-sm font-black italic uppercase">
                    {pu.manufacturer}
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[9px] text-gray-500 uppercase font-bold">
                      Qualy Gap:
                    </span>
                    <span
                      className={cn(
                        "text-[9px] font-black",
                        pu.avgQualyGap === "+0.000s"
                          ? "text-brand"
                          : "text-white",
                      )}
                    >
                      {pu.avgQualyGap}
                    </span>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <span className="text-[8px] text-gray-500 uppercase font-bold mb-1">
                      Reliability
                    </span>
                    <div className="flex gap-0.5">
                      {[...Array(10)].map((_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "w-1 h-3 rounded-full",
                            i < pu.reliability
                              ? "bg-emerald-500"
                              : "bg-white/10",
                          )}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[8px] text-gray-500 uppercase font-bold mb-1">
                      DNFs
                    </span>
                    <span
                      className={cn(
                        "text-xs font-black",
                        pu.dnfCount > 3 ? "text-brand" : "text-white",
                      )}
                    >
                      {pu.dnfCount}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-5 bg-brand/5 border-t border-brand/10">
            <p className="text-[10px] text-gray-400 leading-relaxed italic">
              Data reflects real-time performance of{" "}
              <GlossaryLink term="Boost" onOpen={onOpenGlossary} /> and{" "}
              <GlossaryLink term="Recharge" onOpen={onOpenGlossary} />{" "}
              efficiency across the grid.
            </p>
          </div>
        </section>
      ) : (
        <div className="flex flex-col gap-6">
          <DOTDLeaderboardSection />
          <section className="bg-card-bg p-5 rounded-2xl border border-white/5">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">
              Your Vote History
            </h3>
            <div className="space-y-4">
              {Object.entries(stats.dotdVotes || {}).map(([raceId, vote]) => {
                const v = vote as DOTDState;
                return (
                  <div
                    key={raceId}
                    className="flex flex-col gap-3 p-4 bg-white/5 rounded-xl border border-white/5"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black uppercase tracking-widest text-brand">
                        {raceId.replace("-", " ")}
                      </span>
                      <span className="text-[8px] text-gray-500 font-bold uppercase">
                        Completed
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex flex-col">
                        <span className="text-[8px] text-gray-500 uppercase font-bold">
                          Prediction
                        </span>
                        <span className="text-[10px] font-black truncate">
                          {v.prediction || "None"}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[8px] text-gray-500 uppercase font-bold">
                          Live Vote
                        </span>
                        <span className="text-[10px] font-black truncate">
                          {v.liveVote?.driverId || "None"}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[8px] text-gray-500 uppercase font-bold">
                          Unsung Hero
                        </span>
                        <span className="text-[10px] font-black truncate">
                          {v.unsungHeroVote || "None"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
              {Object.keys(stats.dotdVotes || {}).length === 0 && (
                <div className="py-12 text-center">
                  <p className="text-xs text-gray-500 font-bold uppercase">
                    No votes recorded yet
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      <section className="bg-card-bg p-5 rounded-2xl border border-white/5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
            Circuit Collection
          </h3>
          <span className="text-[10px] font-black text-brand uppercase tracking-widest">
            {stats.viewedCircuits?.length || 0}/{CIRCUITS.length}
          </span>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {CIRCUITS.map((circuit) => {
            const isUnlocked = stats.viewedCircuits?.includes(circuit.id);
            return (
              <div
                key={circuit.id}
                className={cn(
                  "aspect-square rounded-lg flex items-center justify-center text-xl transition-all border",
                  isUnlocked
                    ? "bg-white/5 border-white/10 grayscale-0"
                    : "bg-white/5 border-transparent grayscale opacity-30",
                )}
                title={circuit.name}
              >
                {isUnlocked ? (
                  circuit.flag
                ) : (
                  <Lock size={10} className="text-gray-600" />
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">
          Season History
        </h3>
        <div className="space-y-3">
          {stats.history.length > 0 ? (
            stats.history.map((h) => (
              <div
                key={h.raceId}
                className="bg-card-bg p-4 rounded-2xl border border-white/5 flex items-center justify-between"
              >
                <div>
                  <p className="font-bold">{h.raceName}</p>
                  <p className="text-[10px] text-gray-500 uppercase">
                    {h.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-brand font-black">+{h.points} PTS</p>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-card-bg p-8 rounded-2xl border border-white/5 flex flex-col items-center justify-center opacity-50">
              <BarChart3 size={32} className="text-gray-600 mb-3" />
              <p className="text-[10px] font-bold uppercase tracking-widest">
                No race data yet
              </p>
            </div>
          )}
        </div>
      </section>

      <section>
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">
          Global Leaderboard
        </h3>
        <div className="bg-card-bg rounded-2xl border border-white/5 overflow-hidden">
          {MOCK_LEADERBOARD.slice(0, 5).map((entry, idx) => (
            <div
              key={entry.username}
              className={cn(
                "flex items-center gap-4 p-4 border-b border-white/5",
                idx === 0 ? "bg-brand/5" : "",
              )}
            >
              <span
                className={cn(
                  "w-6 font-black italic",
                  idx === 0 ? "text-yellow-500" : "text-gray-500",
                )}
              >
                {entry.rank}
              </span>
              <div className="size-8 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold">
                {entry.username.substring(0, 2).toUpperCase()}
              </div>
              <span className="flex-1 font-bold text-sm">{entry.username}</span>
              <span className="font-black text-xs">
                {entry.points.toLocaleString()}
              </span>
            </div>
          ))}
          <button className="w-full py-3 text-[10px] font-black uppercase text-gray-500 hover:text-white transition-colors">
            View Full Leaderboard
          </button>
        </div>
      </section>

      <section>
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">
          Settings
        </h3>
        <div className="bg-card-bg rounded-2xl border border-white/5 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-lg bg-brand/10 flex items-center justify-center">
              <ArrowUpCircle className="text-brand" size={16} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase">Race Notifications</p>
              <p className="text-[10px] text-gray-500">
                Reminders for predictions & results
              </p>
            </div>
          </div>
          <button
            onClick={() =>
              updateNotificationSettings(!stats.settings?.notificationsEnabled)
            }
            className={cn(
              "w-12 h-6 rounded-full transition-all relative",
              stats.settings?.notificationsEnabled ? "bg-brand" : "bg-white/10",
            )}
          >
            <motion.div
              animate={{ x: stats.settings?.notificationsEnabled ? 24 : 4 }}
              className="absolute top-1 size-4 bg-white rounded-full shadow-sm"
            />
          </button>
        </div>
      </section>

      {/* Loading Overlay */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="mb-8">
              {/* Team Logo Placeholder */}
              <div className="size-20 bg-white/5 rounded-2xl flex items-center justify-center mb-6 mx-auto border border-white/10">
                <Flag size={40} className="text-brand" />
              </div>
              <h2 className="text-2xl font-black italic uppercase text-brand mb-2">
                Pit Stop in Progress
              </h2>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                {generationStatus}
              </p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <span className="text-6xl font-black italic font-mono text-white">
                {stopwatch.toFixed(1)}
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                Seconds
              </span>
            </div>

            <div className="mt-12 w-48 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                animate={{ x: [-192, 192] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="w-full h-full bg-brand"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Team Picker Modal */}
      <AnimatePresence>
        {showTeamPicker && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[250] bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <div className="bg-card-bg border border-white/10 rounded-3xl w-full max-w-md p-8">
              <h3 className="text-xl font-black italic uppercase mb-6">
                Select New Team
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {F1_TEAMS.map((team) => (
                  <button
                    key={team.id}
                    onClick={() => {
                      updateFavoriteTeam(team.id);
                      setShowTeamPicker(false);
                      fileInputRef.current?.click();
                    }}
                    className={cn(
                      "p-4 rounded-xl border-2 transition-all text-left",
                      stats.favoriteTeam === team.id
                        ? "border-brand bg-brand/10"
                        : "border-white/5 bg-white/5 hover:border-white/20",
                    )}
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest">
                      {team.name}
                    </span>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowTeamPicker(false)}
                className="w-full py-4 text-gray-500 font-black uppercase text-[10px] tracking-widest"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const {
    stats,
    markNotificationPrompted,
    updateNotificationSettings,
    completeOnboarding,
    updateTeamPerformanceFromResults,
    unlockCircuit,
    completeLesson,
    saveLesson,
    unsaveLesson,
    setLastLessonShownDate,
    addBonusXP,
    teamPerformance,
    savePredictions,
    updateH2HRecord,
    syncH2HPredictions,
    updateFavoriteDriver,
  } = usePaddockStore();
  const [activeTab, setActiveTab] = useState("home");
  const [isPaddyChatOpen, setIsPaddyChatOpen] = useState(false);
  const [paddyInitialMessage, setPaddyInitialMessage] = useState<
    string | undefined
  >(undefined);
  const [selectedTeam, setSelectedTeam] = useState<TeamPerformance | null>(
    null,
  );
  const [glossaryTerm, setGlossaryTerm] = useState<string | null>(null);
  const [schedule, setSchedule] = useState<{
    data: ErgastRace[];
    lastUpdated: number;
  } | null>(null);
  const [standings, setStandings] = useState<{
    data: ErgastDriverStanding[];
    lastUpdated: number;
  } | null>(null);
  const [prevStandings, setPrevStandings] = useState<
    ErgastDriverStanding[] | null
  >(() => {
    return safeGet<ErgastDriverStanding[] | null>(
      STORAGE_KEYS.DRIVER_STANDINGS_PREV,
      null,
    );
  });
  const [constructorStandings, setConstructorStandings] = useState<{
    data: any[];
    lastUpdated: number;
  } | null>(null);
  const [prevConstructorStandings, setPrevConstructorStandings] = useState<
    any[] | null
  >(() => {
    return safeGet<any[] | null>(STORAGE_KEYS.CONSTRUCTOR_STANDINGS_PREV, null);
  });
  const [lastResults, setLastResults] = useState<{
    data: ErgastResult[];
    lastUpdated: number;
  } | null>(null);
  const [lastQualy, setLastQualy] = useState<{
    data: any[];
    lastUpdated: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);
  const [showNotificationPrompt, setShowNotificationPrompt] = useState(false);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [showSchoolHub, setShowSchoolHub] = useState(false);
  const [showWeatherRoom, setShowWeatherRoom] = useState(false);
  const [currentWeather, setCurrentWeather] =
    useState<RaceWeekendWeather | null>(null);
  const [showSimulator, setShowSimulator] = useState(false);
  const [simulatorDriverId, setSimulatorDriverId] = useState<
    string | undefined
  >();
  const [unlockedArchive, setUnlockedArchive] = useState<ArchiveBrief | null>(
    null,
  );
  const [showArchiveReader, setShowArchiveReader] =
    useState<ArchiveBrief | null>(null);
  const [revealingH2H, setRevealingH2H] = useState<H2HChallenge | null>(null);

  const triggerLesson = (conditions: {
    predictionType?: string;
    circuitId?: string;
    resultType?: string;
    tierUnlocked?: string;
  }) => {
    const relevantLesson = LESSONS.find((lesson) => {
      if (stats.schoolProgress?.completedLessonIds.includes(lesson.id))
        return false;

      // Check difficulty vs tier
      const userTier =
        stats.totalPoints < 500 ? 1 : stats.totalPoints < 1500 ? 2 : 3;
      if (lesson.difficulty > userTier) return false;

      if (
        conditions.predictionType &&
        lesson.triggerConditions.predictionType === conditions.predictionType
      )
        return true;
      if (
        conditions.circuitId &&
        lesson.triggerConditions.circuitId === conditions.circuitId
      )
        return true;
      if (
        conditions.resultType &&
        lesson.triggerConditions.resultType === conditions.resultType
      )
        return true;
      if (
        conditions.tierUnlocked &&
        lesson.triggerConditions.tierUnlocked === conditions.tierUnlocked
      )
        return true;

      return false;
    });

    if (relevantLesson) {
      setActiveLesson(relevantLesson);
    }
  };

  useEffect(() => {
    if (stats.favoriteTeam) {
      const team = F1_TEAMS.find((t) => t.id === stats.favoriteTeam);
      if (team) {
        document.documentElement.style.setProperty("--brand-color", team.color);
      }
    }
  }, [stats.favoriteTeam]);

  useEffect(() => {
    if (
      !stats.settings?.hasPromptedNotifications &&
      stats.hasCompletedOnboarding
    ) {
      // Small delay to not overwhelm on first load
      const timer = setTimeout(() => setShowNotificationPrompt(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [stats.settings?.hasPromptedNotifications, stats.hasCompletedOnboarding]);

  useEffect(() => {
    if (stats.settings?.notificationsEnabled && schedule?.data) {
      const nextRace = schedule.data.find(
        (r) => new Date(`${r.date}T${r.time || "00:00:00Z"}`) > new Date(),
      );
      if (nextRace) {
        notificationService.scheduleRaceNotifications(
          nextRace,
          stats.totalPoints,
        );
      }
    }
  }, [stats.settings?.notificationsEnabled, schedule, stats.totalPoints]);

  useEffect(() => {
    const loadWeather = async () => {
      if (schedule?.data) {
        const now = new Date();
        const nextRace =
          schedule.data.find(
            (r) => new Date(`${r.date}T${r.time || "00:00:00Z"}`) > now,
          ) || schedule.data[schedule.data.length - 1];
        if (nextRace) {
          safeSet(STORAGE_KEYS.NEXT_RACE, {
            circuitId: nextRace.Circuit.circuitId,
            raceName: nextRace.raceName,
            round: nextRace.round,
            date: nextRace.date,
            country: nextRace.Circuit.Location.country,
            circuitName: nextRace.Circuit.circuitName,
          });
          const circuit =
            CIRCUITS.find((c) => c.id === nextRace.Circuit.circuitId) ||
            CIRCUITS[0];
          const weatherData = await fetchRaceWeekendWeather(
            circuit,
            nextRace.date,
          );
          setCurrentWeather(weatherData);
        }
      }
    };
    loadWeather();
  }, [schedule]);

  const handleEnableNotifications = async () => {
    const granted = await notificationService.requestNotificationPermission();
    if (granted) {
      updateNotificationSettings(true);
      notificationService.sendNotification(
        "Notifications Active",
        "We'll keep you updated on race weekends! 🏎️",
      );
    }
    markNotificationPrompted();
    setShowNotificationPrompt(false);
  };

  const handleDismissPrompt = () => {
    markNotificationPrompted();
    setShowNotificationPrompt(false);
  };

  const nextRace =
    schedule?.data.find(
      (r) => new Date(`${r.date}T${r.time || "00:00:00Z"}`) > new Date(),
    ) || schedule?.data[schedule.data.length - 1];
  const raceState = nextRace
    ? getRaceWeekendState(nextRace.date, nextRace.time)
    : "OFF_SEASON";
  const isRaceWeekend = raceState === "RACE" || raceState === "QUALIFYING";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sch, std, res, qua, cstd] = await Promise.all([
          ergastService.getSchedule(),
          ergastService.getDriverStandings(),
          ergastService.getLastResults(),
          ergastService.getLastQualifying(),
          ergastService.getConstructorStandings(),
        ]);

        setSchedule({
          data: (sch.data as any).MRData.RaceTable.Races,
          lastUpdated: sch.lastUpdated,
        });
        setStandings({
          data:
            (std.data as any).MRData.StandingsTable.StandingsLists?.[0]
              ?.DriverStandings || [],
          lastUpdated: std.lastUpdated,
        });

        // Handle Previous Standings for Position Change calculation
        const currentRound =
          (std.data as any).MRData.StandingsTable.StandingsLists?.[0]?.round ||
          "0";
        const savedPrevRound = safeGet<string | null>(
          STORAGE_KEYS.STANDINGS_ROUND,
          null,
        );

        if (savedPrevRound && savedPrevRound !== currentRound) {
          // Round has changed, move current to prev
          const currentSaved = safeGet<any | null>(
            STORAGE_KEYS.DRIVER_STANDINGS,
            null,
          );
          const currentCsaved = safeGet<any | null>(
            STORAGE_KEYS.CONSTRUCTOR_STANDINGS,
            null,
          );
          if (currentSaved) {
            const prevD =
              currentSaved.data.MRData.StandingsTable.StandingsLists?.[0]
                ?.DriverStandings;
            if (prevD) {
              safeSet(STORAGE_KEYS.DRIVER_STANDINGS_PREV, prevD);
              setPrevStandings(prevD);
            }
          }
          if (currentCsaved) {
            const prevC =
              currentCsaved.data.MRData.StandingsTable.StandingsLists?.[0]
                ?.ConstructorStandings;
            if (prevC) {
              safeSet(STORAGE_KEYS.CONSTRUCTOR_STANDINGS_PREV, prevC);
              setPrevConstructorStandings(prevC);
            }
          }
        } else if (!savedPrevRound && parseInt(currentRound) > 1) {
          // First time load but not Round 1, try to fetch previous round
          const prevRound = (parseInt(currentRound) - 1).toString();
          const [pstd, pcstd] = await Promise.all([
            ergastService.getDriverStandings(prevRound),
            ergastService.getConstructorStandings(prevRound),
          ]);
          const psData = (pstd.data as any).MRData.StandingsTable
            .StandingsLists?.[0]?.DriverStandings;
          const pcsData = (pcstd.data as any).MRData.StandingsTable
            .StandingsLists?.[0]?.ConstructorStandings;
          if (psData) {
            safeSet(STORAGE_KEYS.DRIVER_STANDINGS_PREV, psData);
            setPrevStandings(psData);
          }
          if (pcsData) {
            safeSet(STORAGE_KEYS.CONSTRUCTOR_STANDINGS_PREV, pcsData);
            setPrevConstructorStandings(pcsData);
          }
        }
        safeSet(STORAGE_KEYS.STANDINGS_ROUND, currentRound);

        setLastResults({
          data: (res.data as any).MRData.RaceTable.Races?.[0]?.Results || [],
          lastUpdated: res.lastUpdated,
        });

        // Update Founding Season Archive
        updateFoundingSeasonArchive();

        // Auto-update team performance from last results
        const lastRace = (res.data as any).MRData.RaceTable.Races?.[0];
        if (lastRace && lastRace.Results) {
          const raceId = `${lastRace.season}-${lastRace.round}`;
          updateTeamPerformanceFromResults(
            raceId,
            lastRace.raceName,
            lastRace.Results,
          );
        }

        setLastQualy({
          data:
            (qua.data as any).MRData.RaceTable.Races?.[0]?.QualifyingResults ||
            [],
          lastUpdated: qua.lastUpdated,
        });
        setConstructorStandings({
          data:
            (cstd.data as any).MRData.StandingsTable.StandingsLists?.[0]
              ?.ConstructorStandings || [],
          lastUpdated: cstd.lastUpdated,
        });

        if (
          sch.isCached ||
          std.isCached ||
          res.isCached ||
          qua.isCached ||
          cstd.isCached
        ) {
          setIsOffline(true);
        }
      } catch (error) {
        console.error("Failed to fetch Ergast data", error);
        setIsOffline(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-brand/30 pb-32">
      {!stats.hasCompletedOnboarding && (
        <OnboardingScreen onComplete={(teamId) => completeOnboarding(teamId)} />
      )}

      {isOffline && (
        <div className="bg-yellow-500/10 border-b border-yellow-500/20 py-2 px-4 flex items-center justify-center gap-2 sticky top-0 z-50 backdrop-blur-md">
          <Info size={12} className="text-yellow-500" />
          <span className="text-[10px] font-bold text-yellow-500 uppercase tracking-widest">
            Using cached data • Offline Mode
          </span>
        </div>
      )}

      <div className="max-w-md mx-auto px-5 py-8">
        <AnimatePresence mode="wait">
          {activeTab === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HomeScreen
                onNavigate={setActiveTab}
                schedule={schedule}
                loading={loading}
                onOpenGlossary={setGlossaryTerm}
                unlockCircuit={unlockCircuit}
                onTriggerLesson={({ lesson, conditions }) => {
                  if (lesson) setActiveLesson(lesson);
                  else if (conditions) triggerLesson(conditions);
                }}
                onOpenWeatherRoom={() => setShowWeatherRoom(true)}
                weather={currentWeather}
                isRaceWeekend={isRaceWeekend}
                standings={standings?.data || null}
                favoriteDriverId={stats.favoriteDriverId}
                onFavoriteDriverChange={updateFavoriteDriver}
              />
            </motion.div>
          )}
          {activeTab === "predict" && (
            <motion.div
              key="predict"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <PredictScreen
                onNavigate={setActiveTab}
                lastResults={lastResults}
                lastQualy={lastQualy}
                onOpenGlossary={setGlossaryTerm}
                standings={standings}
                constructorStandings={constructorStandings}
                schedule={schedule}
                loading={loading}
                unlockCircuit={unlockCircuit}
                onTriggerLesson={(conditions) => triggerLesson(conditions)}
                prevStandings={prevStandings}
                prevConstructorStandings={prevConstructorStandings}
                onOpenPaddyChat={(msg) => {
                  setPaddyInitialMessage(msg);
                  setIsPaddyChatOpen(true);
                }}
                onOpenSimulator={(driverId) => {
                  setSimulatorDriverId(driverId);
                  setShowSimulator(true);
                }}
                setUnlockedArchive={setUnlockedArchive}
                onRevealH2H={setRevealingH2H}
              />
            </motion.div>
          )}
          {activeTab === "race" && (
            <motion.div
              key="race"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Suspense
                fallback={
                  <div className="space-y-6 flex flex-col">
                    <div className="flex justify-between items-end mb-4">
                      <Skeleton key="skel-1" className="h-8 w-32" />
                      <Skeleton key="skel-2" className="h-4 w-24" />
                    </div>
                    <Skeleton
                      key="skel-3"
                      className="h-48 w-full rounded-2xl"
                    />
                    <div className="flex gap-6 border-b border-white/10 pb-3">
                      <Skeleton key="skel-4" className="h-4 w-16" />
                      <Skeleton key="skel-5" className="h-4 w-20" />
                    </div>
                    <div className="space-y-4">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="flex items-center gap-4">
                          <Skeleton className="size-10 rounded-full" />
                          <div className="flex-1 space-y-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-3 w-16" />
                          </div>
                          <Skeleton className="h-4 w-12" />
                        </div>
                      ))}
                    </div>
                  </div>
                }
              >
                <RaceScreen
                  onNavigate={setActiveTab}
                  standings={standings}
                  loading={loading}
                  onOpenWeatherRoom={() => setShowWeatherRoom(true)}
                />
              </Suspense>
            </motion.div>
          )}
          {activeTab === "leaderboard" && (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LeaderboardScreen
                onNavigate={setActiveTab}
                onTriggerLesson={triggerLesson}
                standings={standings?.data || null}
                constructorStandings={constructorStandings?.data || null}
                prevStandings={prevStandings}
                prevConstructorStandings={prevConstructorStandings}
                schedule={schedule}
                teamPerformance={teamPerformance}
                onViewTeamComparison={(id) =>
                  setSelectedTeam(teamPerformance[id])
                }
                favoriteDriverId={stats.favoriteDriverId}
                onFavoriteDriverChange={updateFavoriteDriver}
              />
            </motion.div>
          )}
          {activeTab === "profile" && (
            <motion.div
              key="profile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {showSchoolHub ? (
                <SchoolHub onBack={() => setShowSchoolHub(false)} />
              ) : (
                <ProfileScreen
                  onOpenGlossary={setGlossaryTerm}
                  loading={loading}
                  onOpenSchool={() => setShowSchoolHub(true)}
                  onTriggerLesson={triggerLesson}
                />
              )}
            </motion.div>
          )}
          {activeTab === "silly-season" && (
            <motion.div
              key="silly-season"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <SillySeasonBoard onBack={() => setActiveTab("home")} />
            </motion.div>
          )}
          {activeTab === "archive" && (
            <motion.div
              key="archive"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LegendArchiveScreen />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isRaceWeekend={isRaceWeekend}
      />

      {/* Ask Paddy FAB */}
      {(activeTab === "race" || activeTab === "predict") && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setIsPaddyChatOpen(true);
            if (
              safeGet<boolean>(STORAGE_KEYS.PADDY_FIRST_CONTACT, false) !== true
            ) {
              safeSet(STORAGE_KEYS.PADDY_FIRST_CONTACT, true);
            }
          }}
          className="fixed right-6 bottom-24 z-[100] size-14 bg-dark-bg border-2 border-brand rounded-full flex items-center justify-center shadow-2xl shadow-brand/40 overflow-hidden"
        >
          <PaddyAvatar size={40} className="mt-1" />
          <div className="absolute -top-1 -right-1 size-4 bg-brand rounded-full border-2 border-dark-bg flex items-center justify-center">
            <span className="text-[8px] font-black text-white">🎧</span>
          </div>
        </motion.button>
      )}

      <PaddyChat
        isOpen={isPaddyChatOpen}
        onClose={() => setIsPaddyChatOpen(false)}
        raceRound={
          schedule?.data.find(
            (r) => new Date(`${r.date}T${r.time || "00:00:00Z"}`) > new Date(),
          )?.round || "2026-monaco"
        }
        initialMessage={paddyInitialMessage}
      />

      <AnimatePresence>
        {activeLesson && (
          <LessonCard
            lesson={activeLesson}
            onClose={() => setActiveLesson(null)}
            onComplete={(quizCorrect) => {
              completeLesson(
                activeLesson.id,
                quizCorrect,
                activeLesson.xpReward,
              );
              setActiveLesson(null);
            }}
            isSaved={
              stats.schoolProgress?.savedLessonIds.includes(activeLesson.id) ||
              false
            }
            onToggleSave={() => {
              if (
                stats.schoolProgress?.savedLessonIds.includes(activeLesson.id)
              ) {
                unsaveLesson(activeLesson.id);
              } else {
                saveLesson(activeLesson.id);
              }
            }}
            onNextLesson={(id) => {
              const next = LESSONS.find((l) => l.id === id);
              if (next) setActiveLesson(next);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {revealingH2H && (
          <H2HResultReveal
            challenge={revealingH2H}
            currentUserId={stats.userId!}
            onClose={() => setRevealingH2H(null)}
            correctAnswers={
              stats.lockedAnswers?.[
                `${revealingH2H.season}-${revealingH2H.raceRound}`
              ] || {}
            }
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSimulator && (
          <TyreStrategySimulator
            circuit={
              CIRCUITS.find(
                (c) =>
                  c.round ===
                  (schedule?.data.find(
                    (r) =>
                      new Date(`${r.date}T${r.time || "00:00:00Z"}`) >
                      new Date(),
                  )?.round || 1),
              ) || CIRCUITS[0]
            }
            drivers={
              standings?.data?.map((s) => ({
                id: s.Driver.driverId,
                name: `${s.Driver.givenName} ${s.Driver.familyName}`,
                team: s.Constructors?.[0]?.name || "Unknown",
                grid: "10",
              })) || []
            }
            initialDriverId={simulatorDriverId}
            onClose={() => setShowSimulator(false)}
            onComplete={(result, driver) => {
              // Handle XP and stats
              const xp = 250;
              addBonusXP(xp);

              // Track stats in localStorage
              const statsKey = STORAGE_KEYS.STRATEGY_STATS;
              const currentStats = safeGet<any>(statsKey, {
                simulationsRun: 0,
                strategiesBetterThanTeam: 0,
                strategiesMatchedTeam: 0,
                avgPositionsGained: 0,
                bestTyreLife: 0,
              });
              currentStats.simulationsRun += 1;

              const gridPos = parseInt(driver.grid || "10");
              const gain = gridPos - result.estimatedPosition;
              if (gain > 0) currentStats.strategiesBetterThanTeam += 1;
              else if (gain === 0) currentStats.strategiesMatchedTeam += 1;

              currentStats.avgPositionsGained =
                (currentStats.avgPositionsGained *
                  (currentStats.simulationsRun - 1) +
                  Math.max(0, gain)) /
                currentStats.simulationsRun;

              // Mock tyre life for achievement (simplified)
              const finalTyreLife = 100 - result.estimatedDegLoss * 100;
              if (finalTyreLife > currentStats.bestTyreLife) {
                currentStats.bestTyreLife = finalTyreLife;
              }

              safeSet(statsKey, currentStats);

              // Trigger Paddock School Lesson tie-in
              const lessonId =
                result.estimatedPosition < 5
                  ? "tyre-deg-mastery"
                  : "undercut-logic";
              const lesson = LESSONS.find((l) => l.id === lessonId);
              if (lesson) setActiveLesson(lesson);

              setShowSimulator(false);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showWeatherRoom && (
          <div className="fixed inset-0 z-[400] bg-black">
            <WeatherRoom
              circuit={
                CIRCUITS.find(
                  (c) =>
                    c.round ===
                    (schedule?.data.find(
                      (r) =>
                        new Date(`${r.date}T${r.time || "00:00:00Z"}`) >
                        new Date(),
                    )?.round || 1),
                ) || CIRCUITS[0]
              }
              onClose={() => setShowWeatherRoom(false)}
              onPredict={(answer) => {
                const existing = stats.predictions.find(
                  (p) => p.questionId === "q_weather",
                );
                if (existing) {
                  // Update existing
                  const updated = stats.predictions.map((p) =>
                    p.questionId === "q_weather"
                      ? { ...p, selectedAnswer: answer }
                      : p,
                  );
                  savePredictions(updated);
                } else {
                  // Add new
                  savePredictions([
                    ...stats.predictions,
                    { questionId: "q_weather", selectedAnswer: answer },
                  ]);
                }
              }}
              userPrediction={
                stats.predictions.find((p) => p.questionId === "q_weather")
                  ?.selectedAnswer
              }
            />
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {glossaryTerm && (
          <GlossaryBottomSheet
            term={glossaryTerm}
            onClose={() => setGlossaryTerm(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showNotificationPrompt && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="w-full max-w-md bg-card-bg border border-brand/30 rounded-3xl p-6 shadow-2xl shadow-brand/20"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="size-12 rounded-2xl bg-brand/20 flex items-center justify-center shrink-0">
                  <ArrowUpCircle className="text-brand" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-black italic uppercase">
                    Race Reminders
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">
                    Want race weekend reminders? We'll only send 4 per weekend.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleDismissPrompt}
                  className="flex-1 py-4 rounded-full font-black uppercase text-xs tracking-widest text-gray-500 border border-white/10 active:scale-95 transition-all"
                >
                  Maybe Later
                </button>
                <button
                  onClick={handleEnableNotifications}
                  className="flex-1 py-4 rounded-full font-black uppercase text-xs tracking-widest bg-brand text-white shadow-lg shadow-brand/20 active:scale-95 transition-all"
                >
                  Enable
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {unlockedArchive && (
          <ArchiveUnlockModal
            archive={unlockedArchive}
            onClose={() => setUnlockedArchive(null)}
            onReadNow={() => {
              setShowArchiveReader(unlockedArchive);
              setUnlockedArchive(null);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showArchiveReader && (
          <StoryReader
            archive={showArchiveReader}
            onClose={() => setShowArchiveReader(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
