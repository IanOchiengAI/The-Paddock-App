import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Swords, Plus, Key, Trophy, AlertCircle, RefreshCw } from "lucide-react";
import { usePaddockStore } from "../hooks/usePaddockStore";
import { H2HChallenge, Circuit } from "../types";
import { H2HBattleCard } from "./H2HBattleCard";
import { H2HChallengeCreator } from "./H2HChallengeCreator";
import { H2HChallengeJoiner } from "./H2HChallengeJoiner";
import { decodeChallenge, getH2HStatus } from "../services/h2hService";
import { cn } from "../utils/cn";

interface H2HScreenProps {
  upcomingRaces: Circuit[];
  onPredict: () => void;
}

export const H2HScreen: React.FC<H2HScreenProps> = ({ upcomingRaces, onPredict }) => {
  const { stats, updateH2HRecord } = usePaddockStore();
  const [createdChallenges, setCreatedChallenges] = useState<H2HChallenge[]>([]);
  const [joinedChallenges, setJoinedChallenges] = useState<H2HChallenge[]>([]);
  const [showCreator, setShowCreator] = useState(false);
  const [showJoiner, setShowJoiner] = useState(false);
  const [pendingChallenge, setPendingChallenge] = useState<H2HChallenge | null>(null);

  useEffect(() => {
    loadChallenges();
    
    // Check for challenge in URL
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get('c');
    if (encoded) {
      const challenge = decodeChallenge(encoded);
      if (challenge && challenge.challenger.userId !== stats.userId) {
        setPendingChallenge(challenge);
        setShowJoiner(true);
        // Clear URL param without refresh
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }
  }, []);

  const loadChallenges = () => {
    const created = JSON.parse(localStorage.getItem('paddock_h2h_created') || '[]');
    const joined = JSON.parse(localStorage.getItem('paddock_h2h_joined') || '[]');
    
    // Update statuses based on time
    const updatedCreated = created.map((c: H2HChallenge) => ({
      ...c,
      status: getH2HStatus(c, c.expiresAt)
    }));
    const updatedJoined = joined.map((c: H2HChallenge) => ({
      ...c,
      status: getH2HStatus(c, c.expiresAt)
    }));

    setCreatedChallenges(updatedCreated);
    setJoinedChallenges(updatedJoined);
    
    localStorage.setItem('paddock_h2h_created', JSON.stringify(updatedCreated));
    localStorage.setItem('paddock_h2h_joined', JSON.stringify(updatedJoined));
  };

  const handleChallengeCreated = (challenge: H2HChallenge) => {
    const updated = [challenge, ...createdChallenges];
    setCreatedChallenges(updated);
    localStorage.setItem('paddock_h2h_created', JSON.stringify(updated));
  };

  const handleJoinCode = (code: string) => {
    // In a real app, this would fetch from a server. 
    // For MVP, we tell them to use the link.
    alert("For MVP, please use the direct challenge link shared by your rival. Codes work best when the full link is used!");
  };

  const handleAcceptChallenge = (challenge: H2HChallenge) => {
    const newChallenge: H2HChallenge = {
      ...challenge,
      opponent: {
        userId: stats.userId!,
        displayName: stats.favoriteTeam ? `${stats.favoriteTeam.charAt(0).toUpperCase() + stats.favoriteTeam.slice(1)} Fan` : "Opponent",
        team: stats.favoriteTeam || null,
        tier: "Strategist",
        predictions: null,
        score: null
      },
      status: "active"
    };

    const updated = [newChallenge, ...joinedChallenges];
    setJoinedChallenges(updated);
    localStorage.setItem('paddock_h2h_joined', JSON.stringify(updated));
    setPendingChallenge(null);
    setShowJoiner(false);
  };

  const handleShare = (challenge: H2HChallenge) => {
    const encoded = btoa(JSON.stringify(challenge));
    const shareUrl = `${window.location.origin}/?c=${encoded}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'F1 Prediction Challenge',
        text: `I challenge you to a Formula 1 prediction battle for the ${challenge.raceName}! Enter code: ${challenge.code} on The Paddock app.`,
        url: shareUrl
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert("Challenge link copied!");
    }
  };

  const activeBattles = [...createdChallenges, ...joinedChallenges].filter(c => c.status !== 'completed');
  const completedBattles = [...createdChallenges, ...joinedChallenges].filter(c => c.status === 'completed');

  return (
    <div className="flex flex-col h-full pb-24">
      {/* Header Stats */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-black text-white italic uppercase tracking-tight">Head-to-Head ⚔️</h2>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Challenge friends. Settle the debate.</p>
        </div>
        <div className="flex gap-1">
          <div className="bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-md text-[10px] font-black uppercase">W {stats.h2hRecord?.wins || 0}</div>
          <div className="bg-gray-500/10 text-gray-500 px-2 py-1 rounded-md text-[10px] font-black uppercase">D {stats.h2hRecord?.draws || 0}</div>
          <div className="bg-red-500/10 text-red-500 px-2 py-1 rounded-md text-[10px] font-black uppercase">L {stats.h2hRecord?.losses || 0}</div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 mb-10">
        <button 
          onClick={() => setShowCreator(true)}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <Swords size={18} />
          Challenge Someone
        </button>
        <button 
          onClick={() => setShowJoiner(true)}
          className="w-full bg-white/5 hover:bg-white/10 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 border border-white/10 transition-all active:scale-95"
        >
          <Key size={18} />
          Enter Challenge Code
        </button>
      </div>

      {/* Active Battles */}
      <section className="mb-10">
        <h3 className="text-xs font-black text-gray-500 uppercase tracking-[4px] mb-4">Active Battles</h3>
        {activeBattles.length > 0 ? (
          <div className="space-y-4">
            {activeBattles.map(challenge => (
              <H2HBattleCard 
                key={challenge.id}
                challenge={challenge}
                currentUserId={stats.userId!}
                onShare={handleShare}
                onPredict={onPredict}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white/5 border border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center text-center">
            <div className="text-gray-600 mb-4"><Swords size={32} /></div>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mb-4">No active battles. Challenge someone before the next race. ⏱️</p>
            <button 
              onClick={() => setShowCreator(true)}
              className="text-brand font-black uppercase tracking-widest text-xs"
            >
              Challenge Now
            </button>
          </div>
        )}
      </section>

      {/* Completed Battles */}
      {completedBattles.length > 0 && (
        <section>
          <h3 className="text-xs font-black text-gray-500 uppercase tracking-[4px] mb-4">Recent History</h3>
          <div className="space-y-4">
            {completedBattles.map(challenge => (
              <H2HBattleCard 
                key={challenge.id}
                challenge={challenge}
                currentUserId={stats.userId!}
                onShare={handleShare}
                onPredict={onPredict}
              />
            ))}
          </div>
        </section>
      )}

      {/* Modals */}
      {showCreator && (
        <H2HChallengeCreator 
          onClose={() => setShowCreator(false)}
          upcomingRaces={upcomingRaces}
          userProfile={{ 
            userId: stats.userId!, 
            displayName: stats.favoriteTeam ? `${stats.favoriteTeam.charAt(0).toUpperCase() + stats.favoriteTeam.slice(1)} Fan` : "User",
            team: stats.favoriteTeam || "ferrari",
            tier: "Strategist"
          }}
          onCreated={handleChallengeCreated}
        />
      )}

      {showJoiner && (
        <H2HChallengeJoiner 
          onClose={() => {
            setShowJoiner(false);
            setPendingChallenge(null);
          }}
          onJoin={handleJoinCode}
          pendingChallenge={pendingChallenge}
          onAccept={handleAcceptChallenge}
        />
      )}
    </div>
  );
};
