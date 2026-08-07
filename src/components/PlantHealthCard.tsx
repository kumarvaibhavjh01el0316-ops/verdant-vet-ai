import React from "react";
import { motion } from "motion/react";
import { Activity, Droplets } from "lucide-react";
import { Plant, UserProfile } from "../types";
import { getTranslation } from "../i18n/translations";

interface PlantHealthCardProps {
  user: UserProfile;
  plants: Plant[];
  onDiagnosePlant?: (plant: Plant) => void;
  onSelectPlantDetail?: (plant: Plant) => void;
}

export const PlantHealthCard: React.FC<PlantHealthCardProps> = ({
  user,
  plants,
  onDiagnosePlant,
  onSelectPlantDetail,
}) => {
  const lang = user?.language || "en";
  const [selectedPlantId, setSelectedPlantId] = React.useState<string | null>(null);

  const selectedPlant = React.useMemo(() => {
    if (!selectedPlantId || !plants) return null;
    return plants.find((p) => p.id === selectedPlantId) || null;
  }, [selectedPlantId, plants]);

  // Calculate health percentage automatically based on selected plant or all plants
  const calculatedHealth = React.useMemo(() => {
    if (selectedPlant) {
      if (typeof selectedPlant.healthScore === "number") return selectedPlant.healthScore;
      if (selectedPlant.healthStatus === "Healthy") return 95;
      if (selectedPlant.healthStatus === "Needs Water") return 75;
      if (selectedPlant.healthStatus === "Attention") return 60;
      return 68;
    }

    if (!plants || !Array.isArray(plants) || plants.length === 0) return 92;
    const scoreSum = plants.reduce((acc, plant) => {
      if (!plant) return acc;
      if (typeof plant.healthScore === "number") return acc + plant.healthScore;
      if (plant.healthStatus === "Healthy") return acc + 95;
      if (plant.healthStatus === "Needs Water") return acc + 75;
      if (plant.healthStatus === "Attention") return acc + 60;
      return acc + 70;
    }, 0);
    return Math.min(100, Math.max(20, Math.round(scoreSum / plants.length)));
  }, [plants, selectedPlant]);

  // Determine dynamic message
  const statusMessage = React.useMemo(() => {
    if (calculatedHealth >= 90) return getTranslation(lang, "plant_doing_excellent");
    if (calculatedHealth >= 75) return getTranslation(lang, "plants_in_good_condition");
    return getTranslation(lang, "plants_need_extra_care");
  }, [calculatedHealth, lang]);

  const badgeMessage = React.useMemo(() => {
    if (calculatedHealth >= 90) return getTranslation(lang, "plant_thriving");
    if (calculatedHealth >= 75) return getTranslation(lang, "plant_growth_stable");
    return getTranslation(lang, "action_required_water");
  }, [calculatedHealth, lang]);

  // Circular gauge math
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (calculatedHealth / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#062c19] via-[#042213] to-[#01180d] p-5 sm:p-6 text-white shadow-2xl border border-emerald-500/30 dark:border-emerald-600/40"
    >
      {/* Background ambient lighting effects */}
      <div className="absolute top-0 right-1/3 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-lime-400/10 rounded-full blur-2xl pointer-events-none" />

      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-950/50 shrink-0">
            <Activity className="w-5 h-5 text-emerald-400 animate-pulse" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold tracking-tight text-white flex items-center gap-2">
              <span>{getTranslation(lang, "plant_health") || "Plant Health Tracker"}</span>
              {selectedPlant && (
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200 border border-emerald-400/30">
                  {selectedPlant.name}
                </span>
              )}
            </h2>
            <p className="text-xs text-emerald-200/80 font-medium">
              {selectedPlant
                ? `${selectedPlant.name} (${selectedPlant.species}) • ${selectedPlant.healthStatus || "Healthy"}`
                : statusMessage}
            </p>
          </div>
        </div>

        {selectedPlant && onDiagnosePlant && (
          <button
            onClick={() => onDiagnosePlant(selectedPlant)}
            className="self-start sm:self-auto px-3.5 py-1.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-emerald-950 text-xs font-extrabold flex items-center gap-1.5 shadow-md transition-all active:scale-95"
          >
            <span>Diagnose {selectedPlant.name}</span>
          </button>
        )}
      </div>

      {/* Choose Specific Saved Plant Buttons Bar */}
      {plants && plants.length > 0 && (
        <div className="mb-5 relative z-10">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300/80">
              {getTranslation(lang, "select_plant_inspect")}
            </span>
            {selectedPlantId && (
              <button
                onClick={() => setSelectedPlantId(null)}
                className="text-[11px] font-semibold text-emerald-300 hover:text-white underline"
              >
                Show All Plants
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setSelectedPlantId(null)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 border ${
                selectedPlantId === null
                  ? "bg-emerald-500 text-emerald-950 border-emerald-400 shadow-md"
                  : "bg-emerald-950/70 text-emerald-200 border-emerald-800/60 hover:bg-emerald-900/80"
              }`}
            >
              <span>🌱 All Garden ({plants.length})</span>
            </button>

            {plants.map((plant) => (
              <button
                key={plant.id}
                onClick={() => setSelectedPlantId(plant.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 border ${
                  selectedPlantId === plant.id
                    ? "bg-emerald-400 text-emerald-950 border-emerald-300 shadow-md"
                    : "bg-emerald-950/70 text-emerald-200 border-emerald-800/60 hover:bg-emerald-900/80"
                }`}
              >
                {plant.image ? (
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="w-4 h-4 rounded-full object-cover shrink-0 border border-white/40"
                  />
                ) : (
                  <span>🪴</span>
                )}
                <span className="truncate max-w-[120px]">{plant.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center relative z-10">
        {/* Left: Circular Health Meter Gauge */}
        <div className="md:col-span-4 flex items-center justify-center sm:justify-start gap-4">
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background Track */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-emerald-950/80"
                strokeWidth="8"
                fill="transparent"
              />
              {/* Glow filter under current progress */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-emerald-400/30"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
              {/* Animated Progress Ring */}
              <motion.circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-emerald-400"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                strokeLinecap="round"
                style={{
                  filter: "drop-shadow(0px 0px 8px rgba(74, 222, 128, 0.9))",
                }}
              />
            </svg>

            {/* Inner Percentage Label */}
            <div className="absolute flex flex-col items-center justify-center text-center">
              <motion.span
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-2xl sm:text-3xl font-black text-white tracking-tight"
              >
                {calculatedHealth}%
              </motion.span>
              <span className="text-[10px] sm:text-xs font-bold text-emerald-400 uppercase tracking-wider">
                {getTranslation(lang, "healthy") || "Healthy"}
              </span>
            </div>
          </div>
        </div>

        {/* Center: Glowing Progress Bar with ECG Pulse and Badge */}
        <div className="md:col-span-5 flex flex-col justify-center space-y-3">
          {/* Progress track */}
          <div className="relative">
            <div className="w-full h-3 rounded-full bg-emerald-950/90 border border-emerald-800/50 overflow-hidden relative shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-lime-300 rounded-full shadow-[0_0_12px_rgba(74,222,128,0.9)] relative"
                initial={{ width: "0%" }}
                animate={{ width: `${calculatedHealth}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </div>

            {/* ECG Pulse heartbeat wave at current progress percentage */}
            <div
              className="absolute -top-3 transition-all duration-1000 transform -translate-x-1/2 pointer-events-none"
              style={{ left: `${Math.min(96, Math.max(10, calculatedHealth))}%` }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-emerald-300 bg-emerald-950/90 border border-emerald-400/80 p-1 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.8)]"
              >
                <svg className="w-4 h-4 text-lime-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </motion.div>
            </div>
          </div>

          {/* Scale percentages */}
          <div className="flex justify-between text-[10px] font-bold text-emerald-300/70 px-1">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>

          {/* Glowing Status Badge */}
          <div className="pt-1">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 font-semibold text-xs shadow-md shadow-emerald-950/60 backdrop-blur-md"
            >
              <span className="text-sm">🌱</span>
              <span>{badgeMessage}</span>
            </motion.div>
          </div>
        </div>

        {/* Right: Cute Animated Potted Plant Illustration */}
        <div className="md:col-span-3 flex items-center justify-center relative min-h-[120px]">
          {/* Floating Leaves Animation */}
          <motion.div
            animate={{
              y: [0, -8, 0],
              x: [0, 4, 0],
              rotate: [0, 15, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
            className="absolute top-1 left-4 text-emerald-400 pointer-events-none"
          >
            <svg className="w-5 h-5 fill-emerald-400/80" viewBox="0 0 24 24">
              <path d="M17,8C8,10,5,16,5,16C5,16,11,15,14,11C17,7,17,8,17,8Z" />
            </svg>
          </motion.div>

          <motion.div
            animate={{
              y: [0, -10, 0],
              x: [0, -5, 0],
              rotate: [0, -20, 0],
              opacity: [0.5, 0.9, 0.5],
            }}
            transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-6 right-2 text-lime-400 pointer-events-none"
          >
            <svg className="w-4 h-4 fill-lime-300/80" viewBox="0 0 24 24">
              <path d="M17,8C8,10,5,16,5,16C5,16,11,15,14,11C17,7,17,8,17,8Z" />
            </svg>
          </motion.div>

          {/* Water drop badge in top right */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            className="absolute top-0 right-3 w-8 h-8 rounded-full bg-cyan-950/80 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
            title="Optimal Moisture Level"
          >
            <Droplets className="w-4 h-4 text-cyan-300 fill-cyan-400/20" />
          </motion.div>

          {/* Plant & Pot SVG */}
          <div className="relative group flex flex-col items-center">
            {/* Glowing Aura behind Plant */}
            <div className="absolute inset-0 bg-emerald-400/20 rounded-full blur-xl animate-pulse" />

            {/* Plant Stems & Leaves */}
            <motion.div
              animate={{
                scale: [1, 1.02, 1],
                rotate: [0, 1, -1, 0],
              }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative z-10 -mb-2"
            >
              <svg className="w-24 h-24 sm:w-28 sm:h-28" viewBox="0 0 100 100" fill="none">
                {/* Center Stem */}
                <path d="M50 85 C 50 65, 50 40, 50 20" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
                {/* Left Branch */}
                <path d="M50 60 C 40 50, 30 45, 25 40" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
                {/* Right Branch */}
                <path d="M50 50 C 60 40, 70 35, 75 30" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />

                {/* Top Leaf */}
                <path d="M50 20 C 40 10, 50 0, 50 0 C 50 0, 60 10, 50 20 Z" fill="#4ade80" stroke="#22c55e" strokeWidth="1" />
                {/* Upper Left Leaf */}
                <path d="M42 32 C 25 22, 28 38, 42 38 Z" fill="#22c55e" stroke="#16a34a" strokeWidth="1" />
                {/* Upper Right Leaf */}
                <path d="M58 32 C 75 22, 72 38, 58 38 Z" fill="#4ade80" stroke="#22c55e" strokeWidth="1" />
                {/* Mid Left Leaf */}
                <path d="M35 50 C 15 42, 20 60, 35 58 Z" fill="#4ade80" stroke="#22c55e" strokeWidth="1" />
                {/* Mid Right Leaf */}
                <path d="M65 50 C 85 42, 80 60, 65 58 Z" fill="#22c55e" stroke="#16a34a" strokeWidth="1" />
                {/* Lower Left Leaf */}
                <path d="M25 40 C 10 32, 12 50, 25 45 Z" fill="#86efac" stroke="#4ade80" strokeWidth="1" />
                {/* Lower Right Leaf */}
                <path d="M75 30 C 90 22, 88 40, 75 35 Z" fill="#86efac" stroke="#4ade80" strokeWidth="1" />
              </svg>
            </motion.div>

            {/* Cute Pot with Smiling Face */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative z-20 w-16 h-12 sm:w-20 sm:h-14 rounded-b-2xl rounded-t-sm bg-gradient-to-b from-[#1c4d2d] to-[#0d2a18] border border-emerald-500/50 flex flex-col items-center justify-center shadow-lg shadow-emerald-950/80"
            >
              {/* Rim of pot */}
              <div className="absolute -top-1.5 w-[108%] h-2.5 rounded-full bg-[#2a663e] border border-emerald-400/40 shadow-xs" />

              {/* Cute Smiling Face on Pot */}
              <div className="flex flex-col items-center justify-center mt-1">
                {/* Eyes */}
                <div className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-200 shadow-[0_0_4px_rgba(167,243,208,0.8)]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-200 shadow-[0_0_4px_rgba(167,243,208,0.8)]" />
                </div>
                {/* Smile Arc */}
                <svg className="w-4 h-2 mt-0.5 text-emerald-300" viewBox="0 0 20 10" fill="none">
                  <path d="M3 2 C 7 9, 13 9, 17 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>

              {/* Water Ring Ripple base under pot */}
              <div className="absolute -bottom-2 w-20 h-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 blur-[1px]" />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
