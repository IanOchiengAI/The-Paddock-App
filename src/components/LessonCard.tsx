import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Zap, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Bookmark, 
  BookmarkCheck, 
  ChevronRight,
  Lightbulb
} from "lucide-react";
import { Lesson, LessonSection } from "../data/lessons";
import { cn } from "../utils/cn";

interface LessonCardProps {
  lesson: Lesson;
  onClose: () => void;
  onComplete: (quizCorrect: boolean) => void;
  isSaved: boolean;
  onToggleSave: () => void;
  onNextLesson?: (lessonId: string) => void;
}

const VisualAsset = ({ type }: { type: string }) => {
  switch (type) {
    case "undercut_diagram":
      return (
        <div className="relative h-32 w-full bg-white/5 rounded-xl overflow-hidden flex flex-col justify-center gap-8 p-4">
          <div className="h-0.5 w-full bg-white/20 relative">
            <motion.div 
              initial={{ x: -20 }}
              animate={{ x: "100%" }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute -top-1.5 size-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
            />
          </div>
          <div className="h-0.5 w-full bg-white/20 relative">
            <motion.div 
              initial={{ x: -20 }}
              animate={{ x: [0, 100, 100, 300] }}
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.3, 0.7, 1] }}
              className="absolute -top-1.5 size-3 rounded-full bg-brand shadow-[0_0_10px_rgba(232,0,45,0.5)]"
            />
            {/* Pit path */}
            <motion.div 
              initial={{ opacity: 0, pathLength: 0 }}
              animate={{ opacity: 1, pathLength: 1 }}
              className="absolute top-0 left-[30%] w-[40%] h-12 border-b-2 border-l-2 border-brand/50 rounded-bl-xl"
            />
          </div>
          <div className="absolute top-2 left-2 text-[8px] font-black uppercase tracking-widest text-gray-500">Track Layout</div>
        </div>
      );
    case "tyre_delta_graph":
      return (
        <div className="h-32 w-full bg-white/5 rounded-xl p-4 flex items-end gap-4">
          <div className="flex-1 flex flex-col items-center gap-2">
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: "60%" }}
              className="w-full bg-white/20 rounded-t-lg"
            />
            <span className="text-[8px] font-bold text-gray-500 uppercase">Worn</span>
          </div>
          <div className="flex-1 flex flex-col items-center gap-2">
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: "100%" }}
              className="w-full bg-brand rounded-t-lg shadow-[0_0_15px_rgba(232,0,45,0.3)]"
            />
            <span className="text-[8px] font-bold text-brand uppercase">Fresh</span>
          </div>
          <div className="absolute top-2 right-2 text-[8px] font-black uppercase tracking-widest text-brand">Pace Delta</div>
        </div>
      );
    case "compound_comparison":
      return (
        <div className="h-32 w-full bg-white/5 rounded-xl p-4 flex items-center justify-around">
          {[
            { color: "bg-red-600", label: "Soft", hardness: "Soft" },
            { color: "bg-yellow-500", label: "Med", hardness: "Medium" },
            { color: "bg-white", label: "Hard", hardness: "Hard" }
          ].map((c, i) => (
            <motion.div 
              key={c.label}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-2"
            >
              <div className={cn("size-12 rounded-full border-4 border-black/20 flex items-center justify-center text-[10px] font-black text-black/40", c.color)}>
                P
              </div>
              <span className="text-[8px] font-black uppercase tracking-widest text-white">{c.label}</span>
            </motion.div>
          ))}
        </div>
      );
    default:
      return null;
  }
};

export const LessonCard = ({ lesson, onClose, onComplete, isSaved, onToggleSave, onNextLesson }: LessonCardProps) => {
  const [quizAttempted, setQuizAttempted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showXPAnim, setShowXPAnim] = useState(false);

  const categoryColors: Record<string, string> = {
    strategy: "text-red-500 bg-red-500/10 border-red-500/20",
    tyres: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    regulations: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    "2026": "text-purple-500 bg-purple-500/10 border-purple-500/20",
    cars: "text-teal-500 bg-teal-500/10 border-teal-500/20",
    history: "text-yellow-600 bg-yellow-600/10 border-yellow-600/20",
    circuits: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20"
  };

  const handleOptionSelect = (idx: number) => {
    if (quizAttempted) return;
    setSelectedOption(idx);
    setQuizAttempted(true);
    if (idx === lesson.quiz?.correctIndex) {
      setShowXPAnim(true);
      setTimeout(() => setShowXPAnim(false), 1000);
    }
  };

  return (
    <motion.div 
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-x-0 bottom-0 z-[500] h-[85vh] bg-[#0A0A0A] border-t border-white/10 rounded-t-[2rem] flex flex-col overflow-hidden shadow-2xl"
    >
      {/* Drag Handle */}
      <div className="w-12 h-1.5 bg-white/10 rounded-full mx-auto mt-4 mb-2 shrink-0" />

      {/* Header */}
      <div className="px-6 py-4 flex flex-col gap-4 shrink-0">
        <div className="flex justify-between items-center">
          <span className={cn("px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border", categoryColors[lesson.category])}>
            {lesson.category}
          </span>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-gray-500">
              <Clock size={12} />
              <span className="text-[10px] font-bold uppercase tracking-widest">{lesson.estimatedReadTime}s read</span>
            </div>
            <button onClick={onClose} className="size-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white">
              <X size={20} />
            </button>
          </div>
        </div>
        <div className="flex justify-between items-start gap-4">
          <h2 className="text-3xl font-black italic uppercase text-white leading-tight flex-1">
            {lesson.title}
          </h2>
          <div className="flex flex-col items-end gap-1">
            <span className="text-amber-500 font-black text-sm flex items-center gap-1">
              <Zap size={16} fill="currentColor" /> +{lesson.xpReward} XP
            </span>
            <button 
              onClick={onToggleSave}
              className={cn("transition-colors", isSaved ? "text-brand" : "text-gray-500 hover:text-white")}
            >
              {isSaved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-6 pb-12 custom-scrollbar">
        <div className="relative pl-4 border-l-4 border-brand py-2 mb-8 bg-white/5 rounded-r-xl">
          <p className="text-lg text-white italic leading-relaxed opacity-90">
            "{lesson.content.hook}"
          </p>
        </div>

        <div className="space-y-10">
          {lesson.content.sections.map((section, idx) => (
            <div key={idx} className="space-y-4">
              <h3 className="text-lg font-black italic uppercase text-white">{section.heading}</h3>
              <p className="text-[#AAAAAA] leading-relaxed text-sm">
                {section.body}
              </p>
              {section.visual && (
                <div className="mt-4">
                  <VisualAsset type={section.visual} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Fact */}
        <div className="mt-12 p-6 bg-[#2A0000] rounded-2xl border border-brand/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Zap size={64} fill="white" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb size={18} className="text-brand" />
            <span className="text-[10px] font-black text-brand uppercase tracking-[0.2em]">Quick Fact</span>
          </div>
          <p className="text-sm text-white font-medium leading-relaxed italic">
            {lesson.content.quickFact}
          </p>
        </div>

        {/* Quiz Section */}
        {lesson.quiz && (
          <div className="mt-12 pt-12 border-t border-white/10">
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle2 size={20} className="text-brand" />
              <h3 className="text-xl font-black italic uppercase text-white">Test Yourself</h3>
            </div>
            
            <p className="text-lg font-bold text-white mb-6 leading-tight">
              {lesson.quiz.question}
            </p>

            <div className="space-y-3">
              {lesson.quiz.options.map((option, idx) => {
                const isCorrect = idx === lesson.quiz?.correctIndex;
                const isSelected = selectedOption === idx;
                
                let buttonClass = "w-full p-4 rounded-xl border-2 text-left transition-all relative overflow-hidden ";
                if (!quizAttempted) {
                  buttonClass += "border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10";
                } else if (isCorrect) {
                  buttonClass += "border-emerald-500 bg-emerald-500/20 text-white";
                } else if (isSelected && !isCorrect) {
                  buttonClass += "border-red-500 bg-red-500/20 text-white";
                } else {
                  buttonClass += "border-white/5 bg-white/5 opacity-50";
                }

                return (
                  <button 
                    key={idx}
                    disabled={quizAttempted}
                    onClick={() => handleOptionSelect(idx)}
                    className={buttonClass}
                  >
                    <div className="flex justify-between items-center gap-4">
                      <span className="text-sm font-bold">{option}</span>
                      {quizAttempted && isCorrect && <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />}
                      {quizAttempted && isSelected && !isCorrect && <XCircle size={18} className="text-red-500 shrink-0" />}
                    </div>
                    {isSelected && isCorrect && showXPAnim && (
                      <motion.div 
                        initial={{ y: 0, opacity: 1 }}
                        animate={{ y: -40, opacity: 0 }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-500 font-black text-xl"
                      >
                        +{lesson.xpReward} XP
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {quizAttempted && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10"
                >
                  <p className="text-xs text-gray-400 leading-relaxed italic">
                    {lesson.quiz.explanation}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {quizAttempted && (
              <button 
                onClick={() => onComplete(selectedOption === lesson.quiz?.correctIndex)}
                className="mt-8 w-full py-4 bg-white text-black font-black uppercase tracking-widest rounded-full shadow-xl shadow-white/10 active:scale-95 transition-transform"
              >
                Got It
              </button>
            )}
          </div>
        )}

        {/* Footer: Related Lessons */}
        <div className="mt-12">
          <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Related Lessons</h4>
          <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
            {lesson.content.relatedLessonIds.map(id => (
              <button 
                key={id}
                onClick={() => onNextLesson?.(id)}
                className="shrink-0 px-4 py-2 bg-white/5 border border-white/10 rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors"
              >
                <span className="text-[10px] font-bold text-white uppercase whitespace-nowrap">{id.replace(/_/g, ' ')}</span>
                <ChevronRight size={12} className="text-gray-500" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
