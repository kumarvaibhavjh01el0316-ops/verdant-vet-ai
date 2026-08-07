import React, { useState, useEffect } from "react";
import { Plant, HealthLog, SeverityLevel, LanguageCode } from "../types";
import { compressImage } from "../utils/imageUtils";
import { HomeRemediesModal } from "./HomeRemediesModal";
import { HOME_REMEDIES } from "../data/homeRemedies";
import { getTranslation, translateCareNote } from "../i18n/translations";
import {
  X,
  Droplets,
  Sparkles,
  MapPin,
  Calendar,
  Clock,
  Plus,
  CheckCircle2,
  AlertCircle,
  MessageSquareHeart,
  Camera,
  Edit2,
  Trash2,
  Save,
  Upload,
  FlaskConical,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

interface PlantDetailModalProps {
  plant: Plant | null;
  onClose: () => void;
  onWater: (plantId: string) => void;
  onFertilize: (plantId: string) => void;
  onAddHealthLog: (plantId: string, log: Omit<HealthLog, "id">) => void;
  onAskVetContext: (plantName: string) => void;
  onRediagnose: (plant: Plant) => void;
  onUpdatePlant?: (updatedPlant: Plant) => void;
  onDeletePlant?: (plantId: string) => void;
  language?: LanguageCode;
}

export const PlantDetailModal: React.FC<PlantDetailModalProps> = ({
  plant,
  onClose,
  onWater,
  onFertilize,
  onAddHealthLog,
  onAskVetContext,
  onRediagnose,
  onUpdatePlant,
  onDeletePlant,
  language = "en",
}) => {
  const lang = language || "en";
  const [isEditing, setIsEditing] = useState(false);
  const [showAddLog, setShowAddLog] = useState(false);
  const [logNotes, setLogNotes] = useState("");
  const [logStatus, setLogStatus] = useState<SeverityLevel>("Healthy");
  const [logImage, setLogImage] = useState<string | undefined>(undefined);

  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [showHomeRemediesModal, setShowHomeRemediesModal] = useState(false);

  // Edit Plant Form State
  const [editName, setEditName] = useState(plant?.name || "");
  const [editSpecies, setEditSpecies] = useState(plant?.species || "");
  const [editLocation, setEditLocation] = useState(plant?.location || "");
  const [editWaterInterval, setEditWaterInterval] = useState(plant?.waterIntervalDays || 7);
  const [editHealthStatus, setEditHealthStatus] = useState<SeverityLevel>(plant?.healthStatus || "Healthy");
  const [editNotes, setEditNotes] = useState(plant?.notes || "");
  const [editImage, setEditImage] = useState(plant?.image || "");

  useEffect(() => {
    if (plant) {
      setEditName(plant.name || "");
      setEditSpecies(plant.species || "");
      setEditLocation(plant.location || "");
      setEditWaterInterval(plant.waterIntervalDays || 7);
      setEditHealthStatus(plant.healthStatus || "Healthy");
      setEditNotes(plant.notes || "");
      setEditImage(plant.image || "");
      setIsEditing(false);
      setShowAddLog(false);
      setShowConfirmDelete(false);
    }
  }, [plant]);

  if (!plant) return null;

  const handleLogImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const raw = reader.result as string;
        const compressed = await compressImage(raw, 600, 600, 0.7);
        setLogImage(compressed);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const raw = reader.result as string;
        const compressed = await compressImage(raw, 600, 600, 0.7);
        setEditImage(compressed);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logNotes.trim()) return;

    onAddHealthLog(plant.id, {
      date: new Date().toISOString().split("T")[0],
      notes: logNotes,
      status: logStatus,
      image: logImage,
    });

    setLogNotes("");
    setLogImage(undefined);
    setShowAddLog(false);
  };

  const handleSavePlantEdits = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;

    if (onUpdatePlant) {
      onUpdatePlant({
        ...plant,
        name: editName.trim(),
        nickname: editName.trim(),
        species: editSpecies.trim() || editName.trim(),
        location: editLocation.trim(),
        waterIntervalDays: Number(editWaterInterval) || 7,
        healthStatus: editHealthStatus,
        notes: editNotes.trim(),
        image: editImage,
      });
    }

    setIsEditing(false);
  };

  const handleDelete = () => {
    setShowConfirmDelete(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-xl bg-stone-50 dark:bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-stone-200 dark:border-stone-800 my-8">
        {/* Top Image Banner with Close & Quick Controls */}
        <div className="relative h-64 w-full bg-stone-900">
          <img
            src={isEditing ? editImage : plant.image}
            alt={plant.name}
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/30 to-transparent" />

          {/* Close & Edit/Delete Buttons */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            {!isEditing ? (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-3 py-1.5 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md text-xs font-semibold flex items-center gap-1 transition-all"
                  title={getTranslation(lang, "edit_plant")}
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>{getTranslation(lang, "edit")}</span>
                </button>
                {onDeletePlant && (
                  <button
                    onClick={handleDelete}
                    className="p-2 rounded-full bg-rose-900/60 hover:bg-rose-900 text-rose-200 backdrop-blur-md transition-all"
                    title={getTranslation(lang, "delete_plant")}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </>
            ) : (
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md text-xs font-semibold transition-all"
              >
                {getTranslation(lang, "cancel_edit")}
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Title Header on Banner */}
          <div className="absolute bottom-4 inset-x-5 text-white">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-800/90 text-emerald-200 backdrop-blur-md">
                {getTranslation(lang, "confidence")}: {plant.healthScore}%
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-stone-800/80 text-stone-300 backdrop-blur-md">
                {getTranslation(lang, plant.healthStatus === "Healthy" ? "healthy" : "filter_care")}
              </span>
            </div>
            <h2 className="text-2xl font-bold">{isEditing ? editName || getTranslation(lang, "edit_plant") : plant.name}</h2>
            <p className="text-xs text-stone-300 italic">{isEditing ? editSpecies : plant.species}</p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          {/* EDIT FORM MODE */}
          {isEditing ? (
            <form onSubmit={handleSavePlantEdits} className="space-y-4 bg-white dark:bg-stone-800 p-4 rounded-2xl border border-stone-200 dark:border-stone-700">
              <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <Edit2 className="w-4 h-4 text-emerald-600" />
                {getTranslation(lang, "edit_plant_info")}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-stone-600 dark:text-stone-300 mb-1">
                    {getTranslation(lang, "plant_name")}
                  </label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-600 dark:text-stone-300 mb-1">
                    {getTranslation(lang, "species")}
                  </label>
                  <input
                    type="text"
                    value={editSpecies}
                    onChange={(e) => setEditSpecies(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-stone-600 dark:text-stone-300 mb-1">
                    {getTranslation(lang, "location")}
                  </label>
                  <input
                    type="text"
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-600 dark:text-stone-300 mb-1">
                    {getTranslation(lang, "water_interval_days")}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={editWaterInterval}
                    onChange={(e) => setEditWaterInterval(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-600 dark:text-stone-300 mb-1">
                  {getTranslation(lang, "change_photo")}
                </label>
                <div className="flex items-center gap-3">
                  <label className="cursor-pointer px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2 hover:bg-emerald-100 transition-all">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{getTranslation(lang, "upload_new_photo")}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleEditImageUpload}
                      className="hidden"
                    />
                  </label>
                  <span className="text-[10px] text-stone-400">{getTranslation(lang, "keep_current_photo")}</span>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-600 dark:text-stone-300 mb-1">
                  {getTranslation(lang, "notes")}
                </label>
                <textarea
                  rows={2}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                {onDeletePlant ? (
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="px-3 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 dark:bg-rose-950/80 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center gap-1.5 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{getTranslation(lang, "delete_plant")}</span>
                  </button>
                ) : <div />}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300"
                  >
                    {getTranslation(lang, "cancel")}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-md flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{getTranslation(lang, "save_changes")}</span>
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <>
              {/* Quick Info Bar */}
              <div className="grid grid-cols-2 gap-3 bg-white dark:bg-stone-800/80 p-4 rounded-2xl border border-stone-200 dark:border-stone-700">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <p className="text-[10px] text-stone-500 uppercase font-bold">
                      {getTranslation(lang, "location")}
                    </p>
                    <p className="text-xs font-medium text-stone-800 dark:text-stone-200">
                      {plant.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-sky-600 shrink-0" />
                  <div>
                    <p className="text-[10px] text-stone-500 uppercase font-bold">
                      {getTranslation(lang, "water_schedule")}
                    </p>
                    <p className="text-xs font-medium text-stone-800 dark:text-stone-200">
                      {plant.waterIntervalDays}d
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Bar (Home Remedies, Re-diagnose, Ask Vet) */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setShowHomeRemediesModal(true)}
                  className="py-2.5 px-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold flex flex-col items-center gap-1 transition-all shadow-md active:scale-95"
                >
                  <FlaskConical className="w-4 h-4 text-emerald-200" />
                  <span>{getTranslation(lang, "home_remedies")}</span>
                </button>

                <button
                  onClick={() => onRediagnose(plant)}
                  className="py-2.5 px-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 hover:bg-emerald-200 dark:hover:bg-emerald-900 text-emerald-900 dark:text-emerald-300 text-xs font-bold flex flex-col items-center gap-1 transition-all"
                >
                  <Camera className="w-4 h-4 text-emerald-600" />
                  <span>{getTranslation(lang, "re_diagnose")}</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onAskVetContext(`I need guidance on my plant ${plant.name} (${plant.species}) located in ${plant.location}. Health status: ${plant.healthStatus}.`);
                  }}
                  className="py-2.5 px-2 rounded-xl bg-teal-100 dark:bg-teal-950/80 hover:bg-teal-200 dark:hover:bg-teal-900 text-teal-900 dark:text-teal-300 text-xs font-bold flex flex-col items-center gap-1 transition-all"
                >
                  <MessageSquareHeart className="w-4 h-4 text-teal-600" />
                  <span>{getTranslation(lang, "ask_botanist")}</span>
                </button>
              </div>

              {/* Plant Notes Section */}
              {plant.notes && (
                <div className="p-4 rounded-2xl bg-stone-100 dark:bg-stone-800/60 border border-stone-200/60 dark:border-stone-700/60 text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                  <span className="font-bold text-stone-900 dark:text-stone-100 block mb-1">
                    {getTranslation(lang, "care_notes")}:
                  </span>
                  {translateCareNote(plant.notes, lang)}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal Overlay */}
      {showConfirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className="max-w-sm w-full bg-white dark:bg-stone-900 rounded-3xl p-6 border border-stone-200 dark:border-stone-800 shadow-2xl text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto shadow-inner">
              <Trash2 className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                {getTranslation(lang, "remove_plant")}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                {getTranslation(lang, "remove_plant_confirm")} (<span className="font-semibold text-stone-800 dark:text-stone-200">{plant.name}</span>)
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmDelete(false)}
                className="flex-1 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 text-xs font-semibold hover:bg-stone-100 dark:hover:bg-stone-800 transition-all"
              >
                {getTranslation(lang, "cancel")}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onDeletePlant) {
                    onDeletePlant(plant.id);
                  }
                  setShowConfirmDelete(false);
                  onClose();
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md transition-all active:scale-95"
              >
                {getTranslation(lang, "delete_plant")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Home Remedies Modal */}
      <HomeRemediesModal
        isOpen={showHomeRemediesModal}
        onClose={() => setShowHomeRemediesModal(false)}
        plant={plant}
        language={lang}
        onApplyRemedy={(plantId, remedyTitle, category) => {
          if (onAddHealthLog) {
            onAddHealthLog(plantId, {
              date: new Date().toISOString().split("T")[0],
              notes: `Applied DIY Home Remedy: ${remedyTitle} (${category}).`,
              status: "In Care",
              diagnosisSummary: remedyTitle,
            });
          }
        }}
        onAskVetContext={onAskVetContext}
      />
    </div>
  );
};
