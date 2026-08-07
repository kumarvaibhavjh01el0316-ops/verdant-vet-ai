import React, { useState } from "react";
import { DiagnosisResult, LanguageCode, Plant } from "../types";
import { getTranslation } from "../i18n/translations";
import {
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Droplets,
  HelpCircle,
  PlusCircle,
  MessageSquareHeart,
  RotateCcw,
  Sparkles,
  Info,
} from "lucide-react";

interface DiagnosisResultCardProps {
  diagnosis: DiagnosisResult;
  onSaveToMyPlants: (diagnosis: DiagnosisResult) => void;
  onAskVet: (contextNote: string) => void;
  onResetScan: () => void;
  selectedSavedPlant?: Plant | null;
  onAttachToExistingPlant?: (plantId: string, diagnosis: DiagnosisResult) => void;
  language?: LanguageCode;
}

export const DiagnosisResultCard: React.FC<DiagnosisResultCardProps> = ({
  diagnosis,
  onSaveToMyPlants,
  onAskVet,
  onResetScan,
  selectedSavedPlant,
  onAttachToExistingPlant,
  language = "en",
}) => {
  const [saved, setSaved] = useState(false);

  if (!diagnosis) return null;

  const lang = language || "en";

  const severityColor = {
    Healthy:
      "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-800",
    Mild: "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950 dark:text-blue-200 dark:border-blue-800",
    Moderate:
      "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800",
    Critical:
      "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950 dark:text-rose-200 dark:border-rose-800",
  }[diagnosis.severity] || "bg-stone-100 text-stone-800 border-stone-300";

  const handleSave = () => {
    if (selectedSavedPlant && onAttachToExistingPlant) {
      onAttachToExistingPlant(selectedSavedPlant.id, diagnosis);
    } else {
      onSaveToMyPlants(diagnosis);
    }
    setSaved(true);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white dark:bg-stone-900 rounded-3xl p-6 shadow-xl border border-stone-200 dark:border-stone-800 transition-all space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100 dark:border-stone-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full border ${severityColor} uppercase tracking-wider flex items-center gap-1`}
            >
              {diagnosis.severity === "Critical" ? (
                <ShieldAlert className="w-3.5 h-3.5" />
              ) : (
                <AlertTriangle className="w-3.5 h-3.5" />
              )}
              {getTranslation(lang, "severity")}: {diagnosis.severity}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
              {getTranslation(lang, "confidence")}: {diagnosis.confidence}%
            </span>
          </div>
          <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-50">
            {diagnosis.plantName}
          </h2>
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">
            {diagnosis.condition}
          </p>
        </div>

        {diagnosis.imageUrl && (
          <img
            src={diagnosis.imageUrl}
            alt={diagnosis.plantName}
            className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-stone-200 dark:border-stone-700 shadow-sm"
          />
        )}
      </div>

      {/* Primary Issue & Diagnosis Summary */}
      <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 rounded-2xl p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1 flex items-center gap-1.5">
          <Info className="w-4 h-4 text-emerald-600" />
          {getTranslation(lang, "diagnosis_complete")}
        </h3>
        <p className="text-sm font-bold text-stone-900 dark:text-stone-100">
          {diagnosis.diseaseOrPest}
        </p>
      </div>

      {/* Grid: Symptoms & Causes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Key Symptoms */}
        <div className="bg-stone-50 dark:bg-stone-800/50 rounded-2xl p-4 border border-stone-200/60 dark:border-stone-700/50">
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
            {getTranslation(lang, "symptoms")}
          </h4>
          <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
            {(diagnosis.symptoms || []).map((sym, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                <span>{sym}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Identified Causes */}
        <div className="bg-stone-50 dark:bg-stone-800/50 rounded-2xl p-4 border border-stone-200/60 dark:border-stone-700/50">
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
            {getTranslation(lang, "root_causes")}
          </h4>
          <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
            {(diagnosis.causes || []).map((cause, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                <span>{cause}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Step-by-Step Treatment Plan */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-stone-900 dark:text-stone-50 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          {getTranslation(lang, "treatment_steps")}
        </h3>
        <div className="space-y-2">
          {(diagnosis.treatmentSteps || []).map((step, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3 rounded-2xl bg-stone-50 dark:bg-stone-800/70 border border-stone-200/80 dark:border-stone-700/60"
            >
              <div className="w-6 h-6 rounded-full bg-emerald-800 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </div>
              <p className="text-xs leading-relaxed text-stone-800 dark:text-stone-200 font-medium">
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Watering & Prevention Adjustments */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
        <div className="p-3.5 rounded-2xl bg-sky-50/80 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60">
          <div className="flex items-center gap-1.5 text-xs font-bold text-sky-800 dark:text-sky-300 mb-1">
            <Droplets className="w-4 h-4 text-sky-600" />
            <span>{getTranslation(lang, "watering_adjustment")}</span>
          </div>
          <p className="text-xs text-stone-700 dark:text-stone-300 leading-normal">
            {diagnosis.wateringAdjustment}
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
            <ShieldAlert className="w-4 h-4 text-amber-600" />
            <span>{getTranslation(lang, "prevention_advice")}</span>
          </div>
          <p className="text-xs text-stone-700 dark:text-stone-300 leading-normal">
            {diagnosis.preventionAdvice}
          </p>
        </div>
      </div>

      {/* Footer Action Buttons */}
      <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onResetScan}
          className="px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-semibold flex items-center gap-1.5 transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{getTranslation(lang, "new_scan")}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              onAskVet(
                `Regarding my ${diagnosis.plantName} diagnosed with ${diagnosis.condition}: ${diagnosis.diseaseOrPest}`
              )
            }
            className="px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md transition-all active:scale-95"
          >
            <MessageSquareHeart className="w-4 h-4" />
            <span>{getTranslation(lang, "ask_vet_about_this")}</span>
          </button>

          <button
            onClick={handleSave}
            disabled={saved}
            className={`px-4 py-2.5 rounded-xl font-semibold text-xs flex items-center gap-1.5 transition-all shadow-md active:scale-95 ${
              saved
                ? "bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-400 cursor-default"
                : "bg-emerald-800 hover:bg-emerald-900 text-white"
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>
              {saved
                ? selectedSavedPlant
                  ? `${getTranslation(lang, "done")} ${selectedSavedPlant.name}`
                  : getTranslation(lang, "save_to_my_plants")
                : selectedSavedPlant
                ? `${getTranslation(lang, "save_to_my_plants")} (${selectedSavedPlant.name})`
                : getTranslation(lang, "save_to_my_plants")}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
