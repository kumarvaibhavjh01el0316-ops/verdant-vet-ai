import React, { useState } from "react";
import { DiagnosticScanner } from "../components/DiagnosticScanner";
import { DiagnosisResultCard } from "../components/DiagnosisResultCard";
import { DiagnosisResult, LanguageCode, Plant } from "../types";
import { AlertCircle, Sparkles, ArrowLeft } from "lucide-react";
import { getTranslation, LANGUAGES } from "../i18n/translations";

interface DiagnoseViewProps {
  plants?: Plant[];
  initialSelectedPlant?: Plant | null;
  onSaveToMyPlants: (diagnosis: DiagnosisResult) => void;
  onAttachToPlant?: (plantId: string, diagnosis: DiagnosisResult) => void;
  onAskVetContext: (contextNote: string) => void;
  language?: LanguageCode;
}

export const DiagnoseView: React.FC<DiagnoseViewProps> = ({
  plants = [],
  initialSelectedPlant = null,
  onSaveToMyPlants,
  onAttachToPlant,
  onAskVetContext,
  language = "en",
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedSavedPlant, setSelectedSavedPlant] = useState<Plant | null>(initialSelectedPlant);

  const langObj = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  const handleScan = async (imageBase64: string, contextNote: string) => {
    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64,
          plantContext: contextNote,
          language: langObj.name,
        }),
      });

      const data = await res.json();
      if (data.success && data.diagnosis) {
        setDiagnosis({
          ...data.diagnosis,
          imageUrl: imageBase64,
          plantName: selectedSavedPlant ? selectedSavedPlant.name : data.diagnosis.plantName,
        });
      } else {
        setErrorMsg("Could not analyze image. Please try another plant photo.");
      }
    } catch (err: any) {
      console.error("Diagnosis error:", err);
      setErrorMsg("Network error connecting to AI Plant Doctor. Please retry.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setDiagnosis(null);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-50 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            {getTranslation(language, "ai_plant_doctor")}
          </h1>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
            {getTranslation(language, "diagnose_subtitle")}
          </p>
        </div>

        {diagnosis && (
          <button
            onClick={handleReset}
            className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 flex items-center gap-1 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{getTranslation(language, "new_scan")}</span>
          </button>
        )}
      </div>

      {errorMsg && (
        <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-2xl text-xs text-rose-800 dark:text-rose-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Show Scanner or Result */}
      {!diagnosis ? (
        <DiagnosticScanner
          onScanComplete={handleScan}
          isAnalyzing={isAnalyzing}
          savedPlants={plants}
          selectedSavedPlant={selectedSavedPlant}
          onSelectSavedPlant={(p) => setSelectedSavedPlant(p)}
          language={language}
        />
      ) : (
        <DiagnosisResultCard
          diagnosis={diagnosis}
          onSaveToMyPlants={onSaveToMyPlants}
          onAskVet={onAskVetContext}
          onResetScan={handleReset}
          selectedSavedPlant={selectedSavedPlant}
          onAttachToExistingPlant={onAttachToPlant}
          language={language}
        />
      )}
    </div>
  );
};
