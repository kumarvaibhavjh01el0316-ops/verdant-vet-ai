import React, { useState, useEffect } from "react";
import { LibraryPlant, LanguageCode } from "../types";
import { getTranslation, translateCareNote } from "../i18n/translations";
import {
  X,
  Sun,
  Droplets,
  Wind,
  Thermometer,
  ShieldAlert,
  Sparkles,
  PlusCircle,
  MapPin,
  Check,
} from "lucide-react";

interface LibraryModalProps {
  plant: LibraryPlant | null;
  onClose: () => void;
  onAddPlantToCollection: (
    libraryPlant: LibraryPlant,
    nickname: string,
    location: string
  ) => void;
  language?: LanguageCode;
}

export const LibraryModal: React.FC<LibraryModalProps> = ({
  plant,
  onClose,
  onAddPlantToCollection,
  language = "en",
}) => {
  const lang = language || "en";
  const [showAddForm, setShowAddForm] = useState(false);
  const [nickname, setNickname] = useState(plant?.name || "");
  const [location, setLocation] = useState("Living Room Window");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (plant) {
      setNickname(plant.name || "");
      setShowAddForm(false);
      setAdded(false);
    }
  }, [plant]);

  if (!plant) return null;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddPlantToCollection(plant, nickname, location);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setShowAddForm(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-lg bg-stone-50 dark:bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-stone-200 dark:border-stone-800 my-8">
        {/* Banner */}
        <div className="relative h-56 w-full bg-stone-900">
          <img
            src={plant.image}
            alt={plant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/30 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 inset-x-5 text-white">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-800/90 text-emerald-200 backdrop-blur-md">
              {plant.category} • {plant.difficulty} Care
            </span>
            <h2 className="text-2xl font-bold mt-1">{plant.name}</h2>
            <p className="text-xs text-stone-300 italic">
              {plant.scientificName}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
          {/* Description */}
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            {plant.description}
          </p>

          {/* Care Parameters Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-2xl bg-white dark:bg-stone-800 border border-stone-200/80 dark:border-stone-700/70 flex items-start gap-2.5">
              <Sun className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] uppercase font-bold text-stone-400">
                  Light
                </p>
                <p className="text-xs font-semibold text-stone-800 dark:text-stone-200">
                  {plant.light}
                </p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-white dark:bg-stone-800 border border-stone-200/80 dark:border-stone-700/70 flex items-start gap-2.5">
              <Droplets className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] uppercase font-bold text-stone-400">
                  Watering
                </p>
                <p className="text-xs font-semibold text-stone-800 dark:text-stone-200">
                  {plant.water}
                </p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-white dark:bg-stone-800 border border-stone-200/80 dark:border-stone-700/70 flex items-start gap-2.5">
              <Wind className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] uppercase font-bold text-stone-400">
                  Humidity
                </p>
                <p className="text-xs font-semibold text-stone-800 dark:text-stone-200">
                  {plant.humidity}
                </p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-white dark:bg-stone-800 border border-stone-200/80 dark:border-stone-700/70 flex items-start gap-2.5">
              <Thermometer className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] uppercase font-bold text-stone-400">
                  Temperature
                </p>
                <p className="text-xs font-semibold text-stone-800 dark:text-stone-200">
                  {plant.temperature}
                </p>
              </div>
            </div>
          </div>

          {/* Pet Toxicity Alert */}
          <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/50 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
            <p className="text-xs font-medium text-rose-900 dark:text-rose-200">
              {plant.toxicity}
            </p>
          </div>

          {/* Expert Care Tips */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              {getTranslation(lang, "doctor_pro_tips")}
            </h4>
            <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
              {(plant.careTips || []).map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                  <span>{translateCareNote(tip, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Add to My Plants Form */}
          {showAddForm ? (
            <form
              onSubmit={handleAddSubmit}
              className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 space-y-3 pt-3"
            >
              <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                Add {plant.name} to My Plants
              </h4>

              <div>
                <label className="block text-[11px] font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Plant Nickname
                </label>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Location in House
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Living Room Window, Desk"
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium text-stone-600 dark:text-stone-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={added}
                  className="px-4 py-1.5 rounded-xl bg-emerald-800 text-white text-xs font-semibold shadow-sm flex items-center gap-1"
                >
                  {added ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added!</span>
                    </>
                  ) : (
                    <span>Confirm Add</span>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setShowAddForm(true)}
              className="w-full py-3 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95"
            >
              <PlusCircle className="w-4 h-4 text-emerald-300" />
              <span>Add to My Plants Collection</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
