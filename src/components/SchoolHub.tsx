import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trophy, 
  Zap, 
  BookOpen, 
  Lock, 
  CheckCircle2, 
  ChevronRight, 
  ArrowLeft,
  Flame,
  Search,
  Bookmark
} from "lucide-react";
import { LESSONS, Lesson, LessonCategory } from "../data/lessons";
import { usePaddockStore } from "../hooks/usePaddockStore";
import { cn } from "../utils/cn";
import { LessonCard } from "./LessonCard";

interface SchoolHubProps {
  onBack: () => void;
}

const CATEGORIES: { id: LessonCategory; label: string; icon: string; color: string }[] = [
  { id: "strategy", label: "Strategy", icon: "🔧", color: "bg-red-500" },
  { id: "tyres", label: "Tyres", icon: "🔴", color: "bg-amber-500" },
  { id: "regulations", label: "Regulations", icon: "📋", color: "bg-blue-500" },
  { id: "2026", label: "2026 Season", icon: "⚡", color: "bg-purple-500" },
  { id: "cars", label: "Cars & Tech", icon: "🏎️", color: "bg-teal-500" },
  { id: "history", label: "History", icon: "🏆", color: "bg-yellow-600" }
];

export const SchoolHub = ({ onBack }: SchoolHubProps) => {
  const { stats, completeLesson, saveLesson, unsaveLesson } = usePaddockStore();
  const [selectedCategory, setSelectedCategory] = useState<LessonCategory | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const progress = stats.schoolProgress || {
    completedLessonIds: [],
    quizResults: {},
    savedLessonIds: [],
    knowledgeXP: 0,
    learningStreak: 0
  };

  const completedCount = progress.completedLessonIds.length;
  const totalLessons = LESSONS.length;
  const knowledgeScore = Math.round((completedCount / totalLessons) * 100);

  // Find strongest category
  const categoryStats = CATEGORIES.map(cat => {
    const catLessons = LESSONS.filter(l => l.category === cat.id);
    const completed = catLessons.filter(l => progress.completedLessonIds.includes(l.id)).length;
    return { ...cat, completed, total: catLessons.length, ratio: completed / catLessons.length };
  });

  const strongestCategory = [...categoryStats].sort((a, b) => b.ratio - a.ratio)[0];

  const filteredLessons = LESSONS.filter(l => {
    const matchesCategory = selectedCategory ? l.category === selectedCategory : true;
    const matchesSearch = l.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          l.content.hook.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const savedLessons = LESSONS.filter(l => progress.savedLessonIds.includes(l.id));

  const handleComplete = (quizCorrect: boolean) => {
    if (activeLesson) {
      completeLesson(activeLesson.id, quizCorrect, activeLesson.xpReward);
      setActiveLesson(null);
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="size-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-black italic uppercase text-white">Paddock School</h2>
        <div className="size-10" /> {/* Spacer */}
      </div>

      {/* Stats Bar */}
      <div className="bg-card-bg border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-brand/10 flex items-center justify-center text-brand">
              <BookOpen size={20} />
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Knowledge Score</p>
              <p className="text-xl font-black italic text-white">{knowledgeScore}%</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Streak</p>
            <div className="flex items-center gap-1 justify-end">
              <span className="text-xl font-black italic text-brand">{progress.learningStreak}</span>
              <Flame size={16} className="text-brand" fill="currentColor" />
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
          <div>
            <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">Lessons Done</p>
            <p className="text-xs font-bold text-white">{completedCount} / {totalLessons}</p>
          </div>
          <div className="text-right">
            <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">Strongest Subject</p>
            <p className="text-xs font-bold text-white flex items-center justify-end gap-1">
              {strongestCategory?.label || "None"} {strongestCategory?.icon || "📚"}
            </p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
        <input 
          type="text"
          placeholder="Search lessons..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand/50 transition-colors"
        />
      </div>

      {/* Category Grid */}
      {!selectedCategory && !searchQuery && (
        <div className="grid grid-cols-2 gap-3">
          {categoryStats.map(cat => (
            <button 
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="bg-card-bg border border-white/5 rounded-2xl p-4 text-left hover:border-white/20 transition-all group"
            >
              <div className={cn("size-10 rounded-xl flex items-center justify-center text-xl mb-3", cat.color + "/10")}>
                {cat.icon}
              </div>
              <h4 className="text-sm font-black italic uppercase text-white mb-1">{cat.label}</h4>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-gray-500">{cat.completed}/{cat.total}</span>
                <div className="h-1 w-12 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full", cat.color)} 
                    style={{ width: `${(cat.completed / cat.total) * 100}%` }}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lesson List */}
      {(selectedCategory || searchQuery) && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest">
              {selectedCategory ? `${selectedCategory.toUpperCase()} LESSONS` : "SEARCH RESULTS"}
            </h3>
            {selectedCategory && (
              <button 
                onClick={() => setSelectedCategory(null)}
                className="text-[10px] font-black text-brand uppercase tracking-widest"
              >
                View All
              </button>
            )}
          </div>
          
          <div className="space-y-2">
            {filteredLessons.map(lesson => {
              const isCompleted = progress.completedLessonIds.includes(lesson.id);
              return (
                <button 
                  key={lesson.id}
                  onClick={() => setActiveLesson(lesson)}
                  className="w-full bg-card-bg border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-white/20 transition-all text-left"
                >
                  <div className={cn(
                    "size-10 rounded-full flex items-center justify-center shrink-0",
                    isCompleted ? "bg-emerald-500/10 text-emerald-500" : "bg-white/5 text-gray-500"
                  )}>
                    {isCompleted ? <CheckCircle2 size={20} /> : <BookOpen size={20} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-white truncate">{lesson.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex gap-0.5">
                        {[1, 2, 3].map(d => (
                          <div 
                            key={d} 
                            className={cn("size-1.5 rounded-full", d <= lesson.difficulty ? "bg-brand" : "bg-white/10")} 
                          />
                        ))}
                      </div>
                      <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">+{lesson.xpReward} XP</span>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-gray-600" />
                </button>
              );
            })}
            {filteredLessons.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-xs text-gray-500 font-bold uppercase">No lessons found</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Reading List */}
      {!selectedCategory && !searchQuery && savedLessons.length > 0 && (
        <div className="mt-4">
          <div className="flex items-center gap-2 mb-4">
            <Bookmark size={16} className="text-brand" />
            <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest">Reading List</h3>
          </div>
          <div className="space-y-2">
            {savedLessons.map(lesson => (
              <button 
                key={lesson.id}
                onClick={() => setActiveLesson(lesson)}
                className="w-full bg-card-bg border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-white/20 transition-all text-left"
              >
                <div className="size-10 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0">
                  <Bookmark size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-white truncate">{lesson.title}</h4>
                  <p className="text-[10px] text-gray-500 uppercase font-bold">{lesson.category}</p>
                </div>
                <ChevronRight size={16} className="text-gray-600" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Lesson Modal */}
      <AnimatePresence>
        {activeLesson && (
          <LessonCard 
            lesson={activeLesson}
            onClose={() => setActiveLesson(null)}
            onComplete={handleComplete}
            isSaved={progress.savedLessonIds.includes(activeLesson.id)}
            onToggleSave={() => progress.savedLessonIds.includes(activeLesson.id) ? unsaveLesson(activeLesson.id) : saveLesson(activeLesson.id)}
            onNextLesson={(id) => {
              const next = LESSONS.find(l => l.id === id);
              if (next) setActiveLesson(next);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
