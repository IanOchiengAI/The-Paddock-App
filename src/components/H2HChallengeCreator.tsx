import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Trophy, Share2, Copy, Check } from "lucide-react";
import { Circuit } from "../types";
import { generateChallengeCode, encodeChallenge } from "../services/h2hService";
import { cn } from "../utils/cn";

interface H2HChallengeCreatorProps {
  onClose: () => void;
  upcomingRaces: Circuit[];
  userProfile: { displayName: string, team: string, tier: string, userId: string };
  onCreated: (challenge: any) => void;
}

export const H2HChallengeCreator: React.FC<H2HChallengeCreatorProps> = ({ 
  onClose, 
  upcomingRaces, 
  userProfile,
  onCreated 
}) => {
  const [step, setStep] = useState(1);
  const [selectedRace, setSelectedRace] = useState<Circuit>(upcomingRaces[0]);
  const [taunt, setTaunt] = useState("");
  const [generatedChallenge, setGeneratedChallenge] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const handleCreate = () => {
    const code = generateChallengeCode();
    const expiresAt = new Date(selectedRace.date + "T13:00:00Z").toISOString();
    
    const challenge = {
      id: `h2h_${Date.now()}`,
      code,
      raceRound: selectedRace.round,
      raceName: selectedRace.name,
      challenger: {
        userId: userProfile.userId,
        displayName: userProfile.displayName,
        team: userProfile.team,
        tier: userProfile.tier,
        predictions: null,
        score: null
      },
      opponent: {
        userId: null,
        displayName: null,
        team: null,
        tier: null,
        predictions: null,
        score: null
      },
      status: "pending",
      winnerId: null,
      createdAt: new Date().toISOString(),
      expiresAt,
      taunt: taunt.trim() || null,
      xpStake: 50
    };

    setGeneratedChallenge(challenge);
    onCreated(challenge);
    setStep(3);
  };

  const handleShare = async () => {
    if (!generatedChallenge) return;
    
    const encoded = encodeChallenge(generatedChallenge);
    const shareUrl = `${window.location.origin}/?c=${encoded}`;
    
    const shareData = {
      title: 'F1 Prediction Challenge',
      text: `I challenge you to a Formula 1 prediction battle for the ${generatedChallenge.raceName}! ${generatedChallenge.taunt ? generatedChallenge.taunt + ' ' : ''}Enter code: ${generatedChallenge.code} on The Paddock app.`,
      url: shareUrl
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (e) {
        copyToClipboard(shareUrl);
      }
    } else {
      copyToClipboard(shareUrl);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[600] flex items-end justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        className="w-full max-w-md bg-[#0A0A0A] rounded-t-[32px] p-8 pb-12 relative border-t border-white/10"
        style={{ height: "85vh" }}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 size-10 rounded-full bg-white/5 flex items-center justify-center text-white"
        >
          <X size={20} />
        </button>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="h-full flex flex-col"
            >
              <div className="text-brand text-[10px] font-black tracking-[4px] uppercase mb-2">Step 1 of 2</div>
              <h2 className="text-2xl font-black text-white mb-6">Pick Your Race</h2>
              
              <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                {upcomingRaces.map((race) => (
                  <button
                    key={race.id}
                    onClick={() => setSelectedRace(race)}
                    className={cn(
                      "w-full p-4 rounded-2xl border transition-all flex items-center gap-4",
                      selectedRace.id === race.id 
                        ? "bg-brand/10 border-brand" 
                        : "bg-white/5 border-white/5 hover:border-white/20"
                    )}
                  >
                    <div className="text-3xl">{race.flag}</div>
                    <div className="flex-1 text-left">
                      <div className="text-white font-black uppercase tracking-tight">{race.name}</div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                        Round {race.round} • {new Date(race.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </div>
                    </div>
                    {selectedRace.id === race.id && (
                      <div className="size-6 rounded-full bg-brand flex items-center justify-center">
                        <Check size={14} className="text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <button 
                onClick={() => setStep(2)}
                className="w-full bg-white text-black py-4 rounded-full font-black uppercase tracking-widest text-sm mt-6"
              >
                Next
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="h-full flex flex-col"
            >
              <div className="text-brand text-[10px] font-black tracking-[4px] uppercase mb-2">Step 2 of 2</div>
              <h2 className="text-2xl font-black text-white mb-2">Add a Taunt</h2>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-8">Optional trash talk</p>
              
              <div className="flex-1">
                <textarea
                  value={taunt}
                  onChange={(e) => setTaunt(e.target.value.slice(0, 80))}
                  placeholder="Think you know this circuit?"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-gray-700 focus:border-brand focus:outline-none transition-all resize-none h-32"
                />
                <div className="flex justify-end mt-2">
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest",
                    taunt.length >= 80 ? "text-red-500" : "text-gray-600"
                  )}>
                    {taunt.length} / 80
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={handleCreate}
                  className="w-full bg-brand text-white py-4 rounded-full font-black uppercase tracking-widest text-sm"
                >
                  Generate Challenge
                </button>
                <button 
                  onClick={() => setStep(1)}
                  className="w-full text-gray-500 py-2 font-black uppercase tracking-widest text-[10px]"
                >
                  Back
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center"
            >
              <div className="size-20 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-6">
                <Trophy size={40} />
              </div>
              <h2 className="text-2xl font-black text-white mb-2">Challenge Created!</h2>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-12">Share this code with your rival</p>
              
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-12 w-full">
                <div className="text-4xl font-mono font-black text-white tracking-[8px] mb-4">
                  {generatedChallenge.code}
                </div>
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-[2px]">
                  {generatedChallenge.raceName} • Round {generatedChallenge.raceRound}
                </div>
              </div>

              <div className="w-full space-y-3">
                <button 
                  onClick={handleShare}
                  className="w-full bg-brand text-white py-4 rounded-full font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2"
                >
                  <Share2 size={18} />
                  {copied ? "Link Copied!" : "Share Challenge Link"}
                </button>
                <button 
                  onClick={() => copyToClipboard(generatedChallenge.code)}
                  className="w-full bg-white/5 text-white py-4 rounded-full font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2"
                >
                  <Copy size={18} />
                  {copied ? "Code Copied!" : "Copy Code Only"}
                </button>
                <button 
                  onClick={onClose}
                  className="w-full text-gray-500 py-4 font-black uppercase tracking-widest text-xs"
                >
                  Done
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
