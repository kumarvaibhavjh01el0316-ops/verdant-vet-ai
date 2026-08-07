import React, { useState } from "react";
import { LibraryPlant, LanguageCode } from "../types";
import { LibraryModal } from "../components/LibraryModal";
import { getTranslation } from "../i18n/translations";
import {
  Search,
  BookOpen,
  Sun,
  Droplets,
  Plus,
  ShieldAlert,
  ChevronRight,
} from "lucide-react";

interface LibraryViewProps {
  libraryPlants: LibraryPlant[];
  onAddPlantToCollection: (
    libraryPlant: LibraryPlant,
    nickname: string,
    location: string
  ) => void;
  language?: LanguageCode;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  libraryPlants,
  onAddPlantToCollection,
  language = "en",
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedPlant, setSelectedPlant] = useState<LibraryPlant | null>(null);

  const lang = language || "en";

  const categoryMap: Record<string, string> = {
    All: getTranslation(lang, "filter_all"),
    "Easy Care": getTranslation(lang, "easy_care"),
    Tropical: getTranslation(lang, "tropical"),
    Indoor: getTranslation(lang, "indoor"),
    "Low Light": getTranslation(lang, "low_light"),
    Succulent: getTranslation(lang, "succulent"),
  };

  const categories = ["All", "Easy Care", "Tropical", "Indoor", "Low Light", "Succulent"];

  const filtered = libraryPlants.filter((plant) => {
    const matchesSearch =
      plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plant.scientificName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plant.category.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;
    if (selectedCategory !== "All" && plant.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-50 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          {getTranslation(lang, "botanical_library")}
        </h1>
        <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
          {getTranslation(lang, "library_subtitle")}
        </p>
      </div>

      {/* Search Bar & Category Chips */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={getTranslation(lang, "search_library_placeholder")}
            className="w-full text-xs pl-10 pr-4 py-2.5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
          />
        </div>

        {/* Category Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? "bg-emerald-800 text-white shadow-sm"
                  : "bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
              }`}
            >
              {categoryMap[cat] || cat}
            </button>
          ))}
        </div>
      </div>

      {/* Plant Library Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((plant) => (
          <div
            key={plant.id}
            onClick={() => setSelectedPlant(plant)}
            className="group bg-white dark:bg-stone-900 rounded-3xl p-4 border border-stone-200/80 dark:border-stone-800 hover:border-emerald-500 transition-all shadow-sm hover:shadow-md cursor-pointer flex flex-col justify-between"
          >
            <div>
              {/* Photo & Category Badge */}
              <div className="relative w-full h-40 rounded-2xl overflow-hidden mb-3 bg-stone-100 dark:bg-stone-800">
                <img
                  src={plant.image}
                  alt={plant.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 left-2.5 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-stone-900/80 text-emerald-300 backdrop-blur-md">
                  {plant.category}
                </span>
                <span className="absolute top-2.5 right-2.5 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-800 text-white shadow-sm">
                  {plant.difficulty}
                </span>
              </div>

              {/* Title & Scientific */}
              <h3 className="font-bold text-stone-900 dark:text-stone-100 text-base group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-colors">
                {plant.name}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 italic mb-2">
                {plant.scientificName}
              </p>

              {/* Quick Specs */}
              <div className="space-y-1 text-xs text-stone-600 dark:text-stone-300">
                <div className="flex items-center gap-1.5">
                  <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="truncate">{plant.light}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span className="truncate">{plant.water}</span>
                </div>
              </div>
            </div>

            {/* Bottom Link Action */}
            <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs font-bold text-emerald-800 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform">
              <span>{getTranslation(lang, "view_care_guide")}</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>

      {/* Library Plant Detail Modal */}
      <LibraryModal
        plant={selectedPlant}
        onClose={() => setSelectedPlant(null)}
        onAddPlantToCollection={onAddPlantToCollection}
        language={lang}
      />
    </div>
  );
};
