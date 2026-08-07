import React, { useState } from "react";
import { Plant, SeverityLevel, LanguageCode } from "../types";
import { getTranslation } from "../i18n/translations";
import {
  X,
  Plus,
  Upload,
  Leaf,
  MapPin,
  Calendar,
  Sparkles,
  Camera,
  Check,
} from "lucide-react";
import { compressImage } from "../utils/imageUtils";

interface AddPlantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPlant: (newPlant: Omit<Plant, "id" | "addedDate">) => void;
  language?: LanguageCode;
}

const PRESET_IMAGES = [
  {
    label: "Monstera / Tropical",
    url: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=600",
  },
  {
    label: "Fiddle Leaf Fig",
    url: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=600",
  },
  {
    label: "Snake Plant",
    url: "https://images.unsplash.com/photo-1599598425947-020645557022?auto=format&fit=crop&q=80&w=600",
  },
  {
    label: "Pothos / Vine",
    url: "https://images.unsplash.com/photo-1596724811751-0ae3c30421e4?auto=format&fit=crop&q=80&w=600",
  },
  {
    label: "Succulent / Cactus",
    url: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&q=80&w=600",
  },
  {
    label: "Peace Lily / Flower",
    url: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?auto=format&fit=crop&q=80&w=600",
  },
];

export const AddPlantModal: React.FC<AddPlantModalProps> = ({
  isOpen,
  onClose,
  onAddPlant,
  language = "en",
}) => {
  const lang = language || "en";
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [location, setLocation] = useState("Living Room");
  const [healthStatus, setHealthStatus] = useState<SeverityLevel>("Healthy");
  const [waterIntervalDays, setWaterIntervalDays] = useState(7);
  const [fertilizeIntervalDays, setFertilizeIntervalDays] = useState(30);
  const [image, setImage] = useState(PRESET_IMAGES[0].url);
  const [notes, setNotes] = useState("");
  const [customUrl, setCustomUrl] = useState("");
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const result = reader.result as string;
        const compressed = await compressImage(result, 600, 600, 0.7);
        setUploadPreview(compressed);
        setImage(compressed);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const finalImage = uploadPreview || customUrl.trim() || image;

    onAddPlant({
      name: name.trim(),
      species: species.trim() || name.trim(),
      nickname: name.trim(),
      location: location.trim() || "Indoor Garden",
      image: finalImage,
      healthStatus,
      healthScore: healthStatus === "Healthy" ? 95 : healthStatus === "Needs Water" ? 75 : 55,
      lastWatered: new Date().toISOString(),
      waterIntervalDays: Number(waterIntervalDays) || 7,
      lastFertilized: new Date().toISOString(),
      fertilizeIntervalDays: Number(fertilizeIntervalDays) || 30,
      notes: notes.trim() || "Manually added to garden collection.",
      healthLogs: [
        {
          id: "log-" + Date.now(),
          date: new Date().toISOString().split("T")[0],
          notes: "Added plant to garden collection.",
          status: healthStatus,
        },
      ],
    });

    // Reset fields
    setName("");
    setSpecies("");
    setNotes("");
    setUploadPreview(null);
    setCustomUrl("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-lg bg-white dark:bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-stone-200 dark:border-stone-800 my-8">
        {/* Header */}
        <div className="relative p-6 bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/30 hover:bg-black/60 text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold">{getTranslation(lang, "add_new_plant")}</h2>
              <p className="text-xs text-emerald-200/80">
                {getTranslation(lang, "save_plant_to_garden")}
              </p>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* Plant Name / Nickname */}
          <div>
            <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
              {getTranslation(lang, "plant_name_nickname")} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sunny Monstera, Office Pothos"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Botanical Species */}
          <div>
            <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
              {getTranslation(lang, "botanical_species")}
            </label>
            <input
              type="text"
              value={species}
              onChange={(e) => setSpecies(e.target.value)}
              placeholder="e.g. Monstera Deliciosa, Epipremnum Aureum"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Grid: Location & Health Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
                {getTranslation(lang, "location")}
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Living Room">Living Room</option>
                <option value="Bedroom Window">Bedroom Window</option>
                <option value="Balcony / Patio">Balcony / Patio</option>
                <option value="Kitchen Counter">Kitchen Counter</option>
                <option value="Office Desk">Office Desk</option>
                <option value="Garden Bed">Garden Bed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
                {getTranslation(lang, "severity")}
              </label>
              <select
                value={healthStatus}
                onChange={(e) => setHealthStatus(e.target.value as SeverityLevel)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Healthy">{getTranslation(lang, "healthy")} (95%)</option>
                <option value="Needs Water">{getTranslation(lang, "watering")} (75%)</option>
                <option value="Attention">{getTranslation(lang, "filter_care")} (60%)</option>
                <option value="In Care">{getTranslation(lang, "filter_care")} (40%)</option>
              </select>
            </div>
          </div>

          {/* Care Intervals */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
                {getTranslation(lang, "water_interval_days")}
              </label>
              <input
                type="number"
                min="1"
                max="60"
                value={waterIntervalDays}
                onChange={(e) => setWaterIntervalDays(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
                {getTranslation(lang, "fertilize_now")} (Days)
              </label>
              <input
                type="number"
                min="1"
                max="180"
                value={fertilizeIntervalDays}
                onChange={(e) => setFertilizeIntervalDays(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Plant Photo Selection */}
          <div className="space-y-2 pt-2 border-t border-stone-100 dark:border-stone-800">
            <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
              {getTranslation(lang, "plant_photo")}
            </label>

            {/* Upload File / Camera */}
            <div className="flex items-center gap-3">
              <label className="cursor-pointer px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2 hover:bg-emerald-100 transition-all">
                <Upload className="w-4 h-4" />
                <span>{getTranslation(lang, "upload_photo")}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              <span className="text-xs text-stone-400">{getTranslation(lang, "pick_sample_below")}</span>
            </div>

            {/* Presets */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1">
              {PRESET_IMAGES.map((preset) => (
                <button
                  type="button"
                  key={preset.label}
                  onClick={() => {
                    setImage(preset.url);
                    setUploadPreview(null);
                  }}
                  className={`relative h-16 rounded-xl overflow-hidden border-2 transition-all ${
                    image === preset.url && !uploadPreview
                      ? "border-emerald-500 ring-2 ring-emerald-500/30"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                  title={preset.label}
                >
                  <img
                    src={preset.url}
                    alt={preset.label}
                    className="w-full h-full object-cover"
                  />
                  {image === preset.url && !uploadPreview && (
                    <div className="absolute inset-0 bg-emerald-900/40 flex items-center justify-center text-white">
                      <Check className="w-4 h-4" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
              {getTranslation(lang, "notes_special_instructions")}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Prefers indirect sunlight, mist weekly..."
              className="w-full px-3.5 py-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 text-xs font-semibold hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              {getTranslation(lang, "cancel")}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-md transition-all active:scale-95 flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>{getTranslation(lang, "save_plant")}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
