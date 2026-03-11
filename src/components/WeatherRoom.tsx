import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  CloudRain, 
  Wind, 
  Thermometer, 
  History, 
  Zap, 
  AlertTriangle, 
  Calendar, 
  MapPin,
  ChevronRight,
  Droplets,
  Sun,
  Cloud,
  CloudLightning,
  Info
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { Circuit } from "../types";
import { 
  fetchRaceWeekendWeather, 
  RaceWeekendWeather, 
  WeatherCondition 
} from "../services/weatherService";

interface WeatherRoomProps {
  circuit: Circuit;
  onClose: () => void;
  onPredict: (answer: string) => void;
  userPrediction?: string;
}

const WeatherRoom: React.FC<WeatherRoomProps> = ({ 
  circuit, 
  onClose, 
  onPredict,
  userPrediction 
}) => {
  const [weather, setWeather] = useState<RaceWeekendWeather | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"forecast" | "history">("forecast");

  useEffect(() => {
    const loadWeather = async () => {
      setLoading(true);
      // For demo purposes, we'll use a fixed date or current date
      const today = new Date().toISOString().split('T')[0];
      const data = await fetchRaceWeekendWeather(circuit, today);
      setWeather(data);
      setLoading(false);
    };
    loadWeather();
  }, [circuit]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#141414] text-white p-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="mb-4"
        >
          <CloudRain className="w-12 h-12 text-blue-400" />
        </motion.div>
        <p className="text-lg font-medium">Analyzing atmospheric data for {circuit.name}...</p>
      </div>
    );
  }

  const chartData = weather?.hourly.slice(10, 20).map(h => ({
    time: new Date(h.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    rainProb: h.rainProb,
    temp: h.temp
  })) || [];

  return (
    <div className="flex flex-col h-full bg-[#141414] text-white overflow-y-auto pb-20">
      {/* Header */}
      <div className="relative h-64 flex-shrink-0">
        <img 
          src={`https://picsum.photos/seed/${circuit.id}/1200/600`} 
          alt={circuit.name}
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 w-full">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{circuit.flag}</span>
            <h1 className="text-3xl font-bold tracking-tighter uppercase">{circuit.name}</h1>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Race Weekend</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{circuit.country}</span>
            </div>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <ChevronRight className="w-6 h-6 rotate-180" />
        </button>
      </div>

      {/* Current Conditions Card */}
      <div className="px-6 -mt-8 relative z-10">
        <div className="bg-[#1E1E1E] rounded-2xl p-6 border border-white/5 shadow-2xl">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">Live Conditions</p>
              <div className="flex items-center gap-3">
                <span className="text-5xl">{weather?.current.condition.emoji}</span>
                <div>
                  <h2 className="text-2xl font-bold">{weather?.current.condition.label}</h2>
                  <p className="text-gray-400 text-sm">Track: {weather?.current.trackTemp}°C | Air: {weather?.current.temp}°C</p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-gray-400 text-xs uppercase font-bold mb-1">
                <Wind className="w-3 h-3" />
                <span>Wind</span>
              </div>
              <p className="text-xl font-bold">{weather?.hourly[new Date().getHours()]?.windSpeed || 12} <span className="text-xs font-normal text-gray-500">km/h</span></p>
            </div>
          </div>

          {/* F1 Impact Banner */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-start gap-3">
            <Zap className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-blue-400 uppercase tracking-tight">F1 Impact</p>
              <p className="text-sm text-gray-300">{weather?.current.condition.impact}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-8 px-6 mt-8 border-b border-white/5">
        <button 
          onClick={() => setActiveTab("forecast")}
          className={`pb-4 text-sm font-bold uppercase tracking-widest transition-colors relative ${activeTab === "forecast" ? "text-white" : "text-gray-500"}`}
        >
          Forecast
          {activeTab === "forecast" && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />}
        </button>
        <button 
          onClick={() => setActiveTab("history")}
          className={`pb-4 text-sm font-bold uppercase tracking-widest transition-colors relative ${activeTab === "history" ? "text-white" : "text-gray-500"}`}
        >
          History
          {activeTab === "history" && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />}
        </button>
      </div>

      <div className="p-6">
        {activeTab === "forecast" ? (
          <div className="space-y-8">
            {/* Hour by Hour */}
            <section>
              <div className="flex justify-between items-end mb-4">
                <h3 className="text-lg font-bold uppercase tracking-tight">Race Day Timeline</h3>
                <span className="text-xs text-gray-500 font-bold uppercase">Local Time</span>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
                {weather?.hourly.slice(12, 18).map((h, i) => (
                  <div 
                    key={i}
                    className={`flex-shrink-0 w-28 p-4 rounded-xl border ${i === 2 ? 'bg-blue-600 border-blue-400' : 'bg-[#1E1E1E] border-white/5'}`}
                  >
                    <p className={`text-xs font-bold mb-2 ${i === 2 ? 'text-blue-100' : 'text-gray-500'}`}>
                      {new Date(h.time).getHours()}:00
                    </p>
                    <span className="text-3xl block mb-2">{h.condition.emoji}</span>
                    <p className="text-lg font-bold mb-1">{Math.round(h.temp)}°</p>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-blue-400">
                      <Droplets className="w-3 h-3" />
                      <span>{h.rainProb}%</span>
                    </div>
                    {i === 2 && (
                      <div className="mt-2 pt-2 border-t border-blue-400/30">
                        <p className="text-[10px] font-black uppercase tracking-tighter">Lights Out</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Rain Probability Chart */}
            <section className="bg-[#1E1E1E] rounded-2xl p-6 border border-white/5">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Rain Probability %</h3>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-xs text-gray-400">Forecast</span>
                </div>
              </div>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorRain" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="time" stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1E1E1E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      itemStyle={{ color: '#3B82F6' }}
                    />
                    <Area type="monotone" dataKey="rainProb" stroke="#3B82F6" fillOpacity={1} fill="url(#colorRain)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>

            {/* Strategy Implications */}
            <section>
              <h3 className="text-lg font-bold uppercase tracking-tight mb-4">Strategy Implications</h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-[#1E1E1E] rounded-xl p-4 border-l-4 border-blue-500">
                  <div className="flex items-center gap-2 mb-2">
                    <Thermometer className="w-4 h-4 text-blue-400" />
                    <h4 className="font-bold">Tyre Choice</h4>
                  </div>
                  <p className="text-sm text-gray-400">{weather?.current.condition.tyre}</p>
                </div>
                <div className="bg-[#1E1E1E] rounded-xl p-4 border-l-4 border-amber-500">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <h4 className="font-bold">Strategic Pivot</h4>
                  </div>
                  <p className="text-sm text-gray-400">{weather?.current.condition.strategy}</p>
                </div>
              </div>
            </section>

            {/* Prediction Question */}
            <section className="bg-gradient-to-br from-blue-900/40 to-indigo-900/40 rounded-2xl p-6 border border-blue-500/30">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-yellow-400" />
                <h3 className="text-lg font-bold uppercase tracking-tight">Weather Prediction</h3>
                <span className="ml-auto bg-yellow-400 text-black text-[10px] font-black px-2 py-0.5 rounded italic">20 PTS</span>
              </div>
              <p className="text-gray-200 mb-6">What will race day conditions be like at {circuit.name}?</p>
              <div className="grid grid-cols-1 gap-3">
                {["Dry", "Mixed/Showers", "Full Wet"].map((option) => (
                  <button
                    key={option}
                    onClick={() => onPredict(option)}
                    className={`p-4 rounded-xl text-left font-bold transition-all border ${
                      userPrediction === option 
                        ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-500/20' 
                        : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Historical Stats */}
            <section className="bg-[#1E1E1E] rounded-2xl p-6 border border-white/5">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Circuit Weather DNA</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase mb-2">
                    <span>Dry Races</span>
                    <span>{circuit.historicWeather.dry}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${circuit.historicWeather.dry}%` }}
                      className="h-full bg-orange-500"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase mb-2">
                    <span>Mixed Conditions</span>
                    <span>{circuit.historicWeather.mixed}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${circuit.historicWeather.mixed}%` }}
                      className="h-full bg-blue-400"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase mb-2">
                    <span>Wet Races</span>
                    <span>{circuit.historicWeather.wet}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${circuit.historicWeather.wet}%` }}
                      className="h-full bg-blue-700"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Historical Moment */}
            {circuit.historicWeatherNote && (
              <section className="bg-white/5 rounded-2xl p-6 border border-white/10 italic text-gray-300 relative overflow-hidden">
                <History className="absolute -right-4 -bottom-4 w-24 h-24 text-white/5" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3 text-blue-400 not-italic">
                    <Info className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Historical Context</span>
                  </div>
                  <p className="text-sm leading-relaxed">"{circuit.historicWeatherNote}"</p>
                </div>
              </section>
            )}

            {/* Last 5 Races */}
            <section>
              <h3 className="text-lg font-bold uppercase tracking-tight mb-4">Last 5 Race Outcomes</h3>
              <div className="space-y-3">
                {circuit.last5Results.map((res, i) => (
                  <div key={i} className="bg-[#1E1E1E] rounded-xl p-4 flex items-center justify-between border border-white/5">
                    <div className="flex items-center gap-4">
                      <span className="text-gray-500 font-bold">{res.year}</span>
                      <div>
                        <p className="font-bold">{res.winner}</p>
                        <p className="text-xs text-gray-500">{res.team}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {/* Mocking weather for historical results */}
                      <Sun className="w-4 h-4 text-orange-400" />
                      <span className="text-xs font-bold text-gray-400 uppercase">Dry</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherRoom;
