import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, MessageSquare } from "lucide-react";
import { PaddyAvatar } from "./PaddyAvatar";
import { 
  callPaddy, 
  canCallPaddy, 
  incrementPaddyCounter, 
  getPaddyCallsRemaining, 
  buildPaddyContext,
  PaddyMessage,
  PADDY_FALLBACKS
} from "../services/paddyService";
import { cn } from "../utils/cn";

interface PaddyChatProps {
  isOpen: boolean;
  onClose: () => void;
  raceRound: string | number;
  initialMessage?: string;
}

export const PaddyChat: React.FC<PaddyChatProps> = ({ isOpen, onClose, raceRound, initialMessage }) => {
  const [messages, setMessages] = useState<PaddyMessage[]>(() => {
    const saved = localStorage.getItem(`paddock_paddy_chat_${raceRound}`);
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [callsRemaining, setCallsRemaining] = useState(getPaddyCallsRemaining(raceRound));
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(`paddock_paddy_chat_${raceRound}`, JSON.stringify(messages));
    }
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages, raceRound]);

  useEffect(() => {
    if (isOpen && initialMessage && messages.length === 0) {
      handleSendMessage(initialMessage);
    }
  }, [isOpen, initialMessage]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isTyping) return;
    if (!canCallPaddy(raceRound)) {
      alert("Paddy's gone quiet. He does this sometimes. Check back next race. 🎧");
      return;
    }

    const userMsg: PaddyMessage = { role: "user", content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const context = buildPaddyContext();
      const fullPrompt = `${context}\n\nUser asks: ${text}`;
      
      const response = await callPaddy(fullPrompt, messages);
      
      const paddyMsg: PaddyMessage = { 
        role: "model", 
        content: response || PADDY_FALLBACKS[Math.floor(Math.random() * PADDY_FALLBACKS.length)] 
      };
      
      setMessages(prev => [...prev, paddyMsg]);
      incrementPaddyCounter(raceRound);
      setCallsRemaining(getPaddyCallsRemaining(raceRound));
    } catch (error: any) {
      let errorMsg = PADDY_FALLBACKS[Math.floor(Math.random() * PADDY_FALLBACKS.length)];
      if (error.message === "RATE_LIMIT") {
        errorMsg = "Paddy needs a coffee. Free tier has limits. Back shortly.";
      }
      setMessages(prev => [...prev, { role: "model", content: errorMsg }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed inset-x-0 bottom-0 z-[1000] h-[75vh] bg-dark-bg border-t border-white/10 rounded-t-[2.5rem] flex flex-col shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-brand/20">
            <div className="flex items-center gap-2">
              <span className="text-white font-black uppercase tracking-widest">Paddy 🎧</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                {callsRemaining} calls remaining
              </span>
              <button onClick={onClose} className="p-1 hover:bg-white/5 rounded-full transition-colors">
                <X size={20} className="text-gray-400" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
            {messages.length === 0 && !isTyping && (
              <div className="flex flex-col gap-4 mt-4">
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">Conversation Starters</p>
                <button 
                  onClick={() => handleSendMessage("What decides this race? 🏁")}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-left text-sm text-white hover:bg-white/10 transition-colors"
                >
                  What decides this race? 🏁
                </button>
                <button 
                  onClick={() => handleSendMessage("What's your take on my picks?")}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-left text-sm text-white hover:bg-white/10 transition-colors"
                >
                  What's your take on my picks?
                </button>
                <button 
                  onClick={() => handleSendMessage("Who's the dark horse this weekend?")}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-left text-sm text-white hover:bg-white/10 transition-colors"
                >
                  Who's the dark horse this weekend?
                </button>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} className={cn("flex gap-3", msg.role === "user" ? "flex-row-reverse" : "flex-row")}>
                {msg.role === "model" && <PaddyAvatar size={24} className="mt-1 shrink-0" />}
                <div className="flex flex-col gap-1 max-w-[80%]">
                  <div className={cn(
                    "p-4 text-sm leading-relaxed",
                    msg.role === "user" 
                      ? "bg-[#1A1A1A] text-white rounded-2xl rounded-tr-none" 
                      : "bg-[#1A0000] text-white rounded-2xl rounded-tl-none border-l-2 border-brand"
                  )}>
                    {msg.content}
                  </div>
                  <span className={cn("text-[8px] font-bold text-gray-600 uppercase tracking-widest", msg.role === "user" ? "text-right" : "text-left")}>
                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3">
                <PaddyAvatar size={24} className="mt-1 shrink-0" />
                <div className="bg-[#1A0000] p-4 rounded-2xl rounded-tl-none border-l-2 border-brand flex gap-1">
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="size-1.5 bg-brand rounded-full" />
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="size-1.5 bg-brand rounded-full" />
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="size-1.5 bg-brand rounded-full" />
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-white/10">
            <div className="relative flex items-center">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage(input)}
                placeholder="Ask Paddy..."
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-14 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-brand/50 transition-colors"
              />
              <button 
                onClick={() => handleSendMessage(input)}
                disabled={!input.trim() || isTyping}
                className="absolute right-2 size-10 bg-brand rounded-full flex items-center justify-center text-white disabled:opacity-50 disabled:scale-95 transition-all"
              >
                <Send size={18} />
              </button>
            </div>
            {input.length > 200 && (
              <p className="text-[10px] text-gray-500 mt-2 text-right">{input.length}/300</p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
