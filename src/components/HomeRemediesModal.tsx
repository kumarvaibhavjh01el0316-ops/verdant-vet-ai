import React, { useState } from "react";
import { Plant, LanguageCode } from "../types";
import { getHomeRemedies, HomeRemedy } from "../data/homeRemedies";
import { getTranslation } from "../i18n/translations";
import {
  X,
  Sparkles,
  CheckCircle2,
  FlaskConical,
  ShieldCheck,
  ChevronRight,
  MessageSquareHeart,
  Leaf,
  Check,
} from "lucide-react";

interface HomeRemediesModalProps {
  isOpen: boolean;
  onClose: () => void;
  plant: Plant | null;
  onApplyRemedy?: (plantId: string, remedyTitle: string, category: string) => void;
  onAskVetContext?: (context: string) => void;
  language?: LanguageCode;
}

export const HomeRemediesModal: React.FC<HomeRemediesModalProps> = ({
  isOpen,
  onClose,
  plant,
  onApplyRemedy,
  onAskVetContext,
  language = "en",
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeRemedyId, setActiveRemedyId] = useState<string | null>(null);
  const [appliedRemedies, setAppliedRemedies] = useState<Record<string, boolean>>({});

  if (!isOpen || !plant) return null;

  const lang = language || "en";
  const remedies = getHomeRemedies(lang);

  const categoryMap: Record<string, string> = {
    All: getTranslation(lang, "filter_all"),
    "Pest Control": getTranslation(lang, "pest_control"),
    "Fungus & Mold": getTranslation(lang, "fungus_mold"),
    "Nutrient Boost": getTranslation(lang, "nutrient_boost"),
    "Root & Soil Care": getTranslation(lang, "root_soil_care"),
  };

  const categories = [
    "All",
    "Pest Control",
    "Fungus & Mold",
    "Nutrient Boost",
    "Root & Soil Care",
  ];

  const recommendedRemedies = remedies.filter((remedy) => {
    if (selectedCategory !== "All" && remedy.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  const isRecommendedForPlant = (remedy: HomeRemedy) => {
    const status = plant.healthStatus || "";
    const notes = (plant.notes || "").toLowerCase();
    const matchesStatus = remedy.targetIssues.some(
      (issue) => issue.toLowerCase() === status.toLowerCase()
    );
    const matchesNotes = remedy.targetIssues.some((issue) =>
      notes.includes(issue.toLowerCase())
    );
    return matchesStatus || matchesNotes;
  };

  const active =
    remedies.find((r) => r.id === activeRemedyId) ||
    recommendedRemedies[0] ||
    remedies[0];

  const handleApply = (remedy: HomeRemedy) => {
    if (onApplyRemedy) {
      onApplyRemedy(plant.id, remedy.title, categoryMap[remedy.category] || remedy.category);
    }
    setAppliedRemedies((prev) => ({ ...prev, [remedy.id]: true }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Header Bar */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            {plant.image ? (
              <img
                src={plant.image}
                alt={plant.name}
                className="w-11 h-11 rounded-2xl object-cover border-2 border-emerald-400/50 shadow-md shrink-0"
              />
            ) : (
              <div className="w-11 h-11 rounded-2xl bg-emerald-700/50 flex items-center justify-center text-xl shrink-0">
                🪴
              </div>
            )}

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
                  {getTranslation(lang, "natural_diy_care")}
                </span>
                <span className="text-xs text-emerald-200/80">• {plant.species}</span>
              </div>
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2 mt-0.5">
                <span>{getTranslation(lang, "home_remedies_for")} {plant.name}</span>
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="px-4 pt-3 pb-2 bg-stone-50 dark:bg-stone-800/60 border-b border-stone-200 dark:border-stone-800 flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? "bg-emerald-800 text-white shadow-sm"
                  : "bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700"
              }`}
            >
              {categoryMap[cat] || cat}
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-5 flex-1 text-stone-800 dark:text-stone-200">
          {/* Quick Notice Banner */}
          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-start gap-3">
            <FlaskConical className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-xs">
              <p className="font-bold text-emerald-900 dark:text-emerald-200">
                {getTranslation(lang, "eco_friendly_remedies")}
              </p>
              <p className="text-emerald-800/80 dark:text-emerald-300/80 mt-0.5 leading-relaxed">
                {getTranslation(lang, "eco_friendly_desc")}
              </p>
            </div>
          </div>

          {/* Grid layout: Left selector list, Right detailed recipe */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Left list of remedies */}
            <div className="md:col-span-5 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500 block">
                {getTranslation(lang, "available_natural_treatments")}
              </span>

              <div className="space-y-2">
                {recommendedRemedies.map((remedy) => {
                  const isSelected = active.id === remedy.id;
                  const isRecommended = isRecommendedForPlant(remedy);
                  const isApplied = appliedRemedies[remedy.id];

                  return (
                    <button
                      key={remedy.id}
                      onClick={() => setActiveRemedyId(remedy.id)}
                      className={`w-full text-left p-3 rounded-2xl transition-all border flex items-center justify-between gap-2 ${
                        isSelected
                          ? "bg-emerald-800 text-white border-emerald-700 shadow-md"
                          : "bg-stone-50 dark:bg-stone-800/80 border-stone-200 dark:border-stone-700/80 hover:border-emerald-500 text-stone-800 dark:text-stone-200"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-xl shrink-0">{remedy.icon}</span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <p className="text-xs font-bold truncate leading-snug">
                              {remedy.title}
                            </p>
                            {isRecommended && (
                              <span
                                className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded ${
                                  isSelected
                                    ? "bg-emerald-400 text-emerald-950"
                                    : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                                }`}
                              >
                                {getTranslation(lang, "recommended")}
                              </span>
                            )}
                          </div>
                          <p
                            className={`text-[10px] truncate mt-0.5 ${
                              isSelected ? "text-emerald-200" : "text-stone-500 dark:text-stone-400"
                            }`}
                          >
                            {categoryMap[remedy.category] || remedy.category} • {remedy.applicationFrequency}
                          </p>
                        </div>
                      </div>

                      {isApplied ? (
                        <CheckCircle2 className={`w-4 h-4 shrink-0 ${isSelected ? "text-emerald-300" : "text-emerald-500"}`} />
                      ) : (
                        <ChevronRight className={`w-4 h-4 shrink-0 ${isSelected ? "text-emerald-200" : "text-stone-400"}`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right details panel for active remedy */}
            <div className="md:col-span-7 p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/80 space-y-4">
              <div className="flex items-start justify-between gap-2 border-b border-stone-200 dark:border-stone-700/80 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{active.icon}</span>
                    <div>
                      <h3 className="text-sm font-extrabold text-stone-900 dark:text-stone-50">
                        {active.title}
                      </h3>
                      <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        {getTranslation(lang, "category_label")} {categoryMap[active.category] || active.category}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">
                    {active.summary}
                  </p>
                </div>
              </div>

              {/* Ingredients */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>{getTranslation(lang, "ingredients_needed")}</span>
                </h4>
                <ul className="space-y-1 bg-white dark:bg-stone-900/80 p-3 rounded-xl border border-stone-200 dark:border-stone-700/60 text-xs">
                  {active.ingredients.map((ing, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-stone-800 dark:text-stone-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Preparation & Application */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{getTranslation(lang, "preparation_application")}</span>
                </h4>
                <ol className="space-y-1.5 bg-white dark:bg-stone-900/80 p-3 rounded-xl border border-stone-200 dark:border-stone-700/60 text-xs">
                  {active.preparationSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-stone-700 dark:text-stone-300">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                        {idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Frequency & Safety Tip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60">
                  <span className="font-bold text-amber-900 dark:text-amber-200 block mb-0.5">
                    ⏱️ {getTranslation(lang, "how_often")}
                  </span>
                  <span className="text-amber-800/90 dark:text-amber-300/90">
                    {active.applicationFrequency}
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60">
                  <span className="font-bold text-sky-900 dark:text-sky-200 block mb-0.5">
                    💡 {getTranslation(lang, "safety_tip")}
                  </span>
                  <span className="text-sky-800/90 dark:text-sky-300/90">
                    {active.safetyTip}
                  </span>
                </div>
              </div>

              {/* Apply Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-stone-200 dark:border-stone-700">
                <button
                  type="button"
                  onClick={() => handleApply(active)}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 ${
                    appliedRemedies[active.id]
                      ? "bg-emerald-900 text-emerald-200 border border-emerald-700"
                      : "bg-emerald-800 hover:bg-emerald-900 text-white"
                  }`}
                >
                  {appliedRemedies[active.id] ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-300" />
                      <span>{getTranslation(lang, "remedy_applied_logged")}</span>
                    </>
                  ) : (
                    <>
                      <Leaf className="w-4 h-4" />
                      <span>{getTranslation(lang, "apply_remedy_for")} {active.title}</span>
                    </>
                  )}
                </button>

                {onAskVetContext && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      const categoryText = categoryMap[active.category] || active.category;
                      const askPrompt =
                        lang === "hi"
                          ? `मैं अपने पौधे ${plant.name} (${plant.species}) के लिए घरेलू उपचार "${active.title}" (${categoryText}) तैयार कर रहा हूँ। क्या आप इसके बारे में अतिरिक्त सलाह दे सकते हैं या मेरे प्रश्नों के उत्तर दे सकते हैं?`
                          : `I am preparing the home remedy "${active.title}" (${categoryText}) for my plant ${plant.name} (${plant.species}). Can you provide extra advice or answer my questions about it?`;
                      onAskVetContext(askPrompt);
                    }}
                    className="py-2.5 px-3 rounded-xl bg-teal-100 dark:bg-teal-950 hover:bg-teal-200 dark:hover:bg-teal-900 text-teal-900 dark:text-teal-200 text-xs font-bold flex items-center gap-1.5 transition-all"
                  >
                    <MessageSquareHeart className="w-4 h-4 text-teal-600" />
                    <span>{getTranslation(lang, "ask_botanist")}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
