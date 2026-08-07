import React from "react";
import { Plant, SeverityLevel, LanguageCode } from "../types";
import { getTranslation } from "../i18n/translations";
import { Droplets, Calendar, Sparkles, MapPin, AlertCircle, CheckCircle2 } from "lucide-react";

interface PlantCardProps {
  plant: Plant;
  onSelect: (plant: Plant) => void;
  onWaterNow?: (plantId: string) => void;
  language?: LanguageCode;
}

export const PlantCard: React.FC<PlantCardProps> = ({
  plant,
  onSelect,
  onWaterNow,
  language = "en",
}) => {
  const lang = language || "en";

  // Calculate days since last watered
  const lastWateredDate = plant?.lastWatered ? new Date(plant.lastWatered) : new Date();
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - lastWateredDate.getTime());
  const daysSinceWatered = isNaN(diffTime) ? 0 : Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const interval = plant?.waterIntervalDays || 7;
  const daysUntilWater = interval - daysSinceWatered;

  const statusBadgeMap: Record<string, { color: string; labelKey: string }> = {
    Healthy: {
      color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200",
      labelKey: "healthy",
    },
    "Needs Water": {
      color: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 border-sky-200",
      labelKey: "filter_care",
    },
    "In Care": {
      color: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border-purple-200",
      labelKey: "filter_care",
    },
  };

  const statusInfo = statusBadgeMap[plant?.healthStatus] || {
    color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200",
    labelKey: plant?.healthStatus === "Healthy" ? "healthy" : "filter_care",
  };

  const statusLabel = getTranslation(lang, statusInfo.labelKey as any) || plant?.healthStatus || "Healthy";

  return (
    <div
      onClick={() => onSelect(plant)}
      className="group relative bg-white dark:bg-stone-900 rounded-3xl p-4 shadow-sm hover:shadow-md border border-stone-200/80 dark:border-stone-800 transition-all cursor-pointer flex flex-col justify-between overflow-hidden"
    >
      {/* Top Image & Badge Header */}
      <div>
        <div className="relative w-full h-44 rounded-2xl overflow-hidden mb-3 bg-stone-100 dark:bg-stone-800">
          <img
            src={plant.image}
            alt={plant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Health Status Badge */}
          <span
            className={`absolute top-2.5 left-2.5 text-[10px] font-bold px-2.5 py-1 rounded-full border backdrop-blur-md shadow-sm ${statusInfo.color}`}
          >
            {statusLabel}
          </span>

          {/* Health Score Pill */}
          <span className="absolute top-2.5 right-2.5 text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-stone-900/80 text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
            {plant.healthScore}%
          </span>
        </div>

        {/* Title & Location */}
        <div className="px-1">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-stone-900 dark:text-stone-100 text-base group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-colors truncate">
              {plant.name}
            </h3>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400 italic truncate">
            {plant.species}
          </p>

          <div className="flex items-center gap-1 text-[11px] text-stone-500 dark:text-stone-400 mt-1">
            <MapPin className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="truncate">{plant.location}</span>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs">
          <Droplets
            className={`w-4 h-4 ${
              daysUntilWater <= 0
                ? "text-rose-500 animate-bounce"
                : "text-sky-500"
            }`}
          />
          <span
            className={`font-semibold ${
              daysUntilWater <= 0
                ? "text-rose-600 dark:text-rose-400"
                : "text-stone-700 dark:text-stone-300"
            }`}
          >
            {daysUntilWater <= 0
              ? getTranslation(lang, "due_today")
              : `${getTranslation(lang, "watering")}: ${daysUntilWater}d`}
          </span>
        </div>
      </div>
    </div>
  );
};
