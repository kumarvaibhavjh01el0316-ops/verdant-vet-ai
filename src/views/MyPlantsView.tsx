import React, { useState } from "react";
import { Plant, HealthLog, LanguageCode } from "../types";
import { PlantCard } from "../components/PlantCard";
import { PlantDetailModal } from "../components/PlantDetailModal";
import { AddPlantModal } from "../components/AddPlantModal";
import { getTranslation } from "../i18n/translations";
import { Plus, Search, Filter, Leaf, Sparkles, Camera } from "lucide-react";

interface MyPlantsViewProps {
  plants: Plant[];
  onSelectPlant: (plant: Plant) => void;
  selectedPlant: Plant | null;
  onCloseDetailModal: () => void;
  onWaterPlant: (plantId: string) => void;
  onFertilizePlant: (plantId: string) => void;
  onAddHealthLog: (plantId: string, log: Omit<HealthLog, "id">) => void;
  onAskVetContext: (plantName: string) => void;
  onNavigate: (tab: string) => void;
  onAddPlant?: (newPlant: Omit<Plant, "id" | "addedDate">) => void;
  onUpdatePlant?: (updatedPlant: Plant) => void;
  onDeletePlant?: (plantId: string) => void;
  language?: LanguageCode;
}

export const MyPlantsView: React.FC<MyPlantsViewProps> = ({
  plants,
  onSelectPlant,
  selectedPlant,
  onCloseDetailModal,
  onWaterPlant,
  onFertilizePlant,
  onAddHealthLog,
  onAskVetContext,
  onNavigate,
  onAddPlant,
  onUpdatePlant,
  onDeletePlant,
  language = "en",
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const lang = language || "en";

  const filteredPlants = plants.filter((plant) => {
    if (!plant) return false;
    const matchesSearch =
      (plant.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (plant.species || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (plant.location || "").toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (statusFilter === "healthy") return plant.healthStatus === "Healthy";
    if (statusFilter === "care") return plant.healthStatus !== "Healthy";
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-50 flex items-center gap-2">
            <Leaf className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            {getTranslation(lang, "my_plant_collection")} ({plants.length})
          </h1>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
            {getTranslation(lang, "track_health_subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-md transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>{getTranslation(lang, "add_plant_btn")}</span>
          </button>

          <button
            onClick={() => onNavigate("diagnose")}
            className="px-3.5 py-2.5 rounded-2xl bg-emerald-900/10 dark:bg-emerald-400/10 hover:bg-emerald-900/20 text-emerald-800 dark:text-emerald-300 font-semibold text-xs flex items-center justify-center gap-1.5 border border-emerald-500/30 transition-all active:scale-95"
          >
            <Camera className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{getTranslation(lang, "quick_ai_diagnose")}</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={getTranslation(lang, "search_plants_placeholder")}
            className="w-full text-xs pl-10 pr-4 py-2.5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {[
            { id: "all", label: getTranslation(lang, "filter_all") },
            { id: "healthy", label: getTranslation(lang, "filter_healthy") },
            { id: "care", label: getTranslation(lang, "filter_care") },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                statusFilter === tab.id
                  ? "bg-emerald-800 text-white shadow-sm"
                  : "bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Plants Grid */}
      {filteredPlants.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPlants.map((plant) => (
            <PlantCard
              key={plant.id}
              plant={plant}
              onSelect={onSelectPlant}
              onWaterNow={onWaterPlant}
              language={lang}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 px-4 bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800 space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 mx-auto flex items-center justify-center">
            <Leaf className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-stone-800 dark:text-stone-200">
            {getTranslation(lang, "no_plants_matching")}
          </h3>
          <p className="text-xs text-stone-500 dark:text-stone-400 max-w-sm mx-auto">
            {getTranslation(lang, "no_plants_desc")}
          </p>
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("all");
              }}
              className="px-4 py-2 rounded-xl border border-stone-300 dark:border-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-300"
            >
              {getTranslation(lang, "clear_filters")}
            </button>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-emerald-800 text-white text-xs font-semibold"
            >
              {getTranslation(lang, "add_plant_btn")}
            </button>
          </div>
        </div>
      )}

      {/* Add New Plant Modal */}
      <AddPlantModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        language={lang}
        onAddPlant={(newPlantData) => {
          if (onAddPlant) {
            onAddPlant(newPlantData);
          }
        }}
      />
    </div>
  );
};
