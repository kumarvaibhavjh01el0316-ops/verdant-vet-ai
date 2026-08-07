import React, { useState, useRef } from "react";
import { X, Upload, Camera, Check, Sparkles, Link as LinkIcon, Image as ImageIcon } from "lucide-react";
import { LanguageCode } from "../types";
import { getTranslation } from "../i18n/translations";
import { compressImage } from "../utils/imageUtils";

interface AvatarSelectorModalProps {
  currentAvatar: string;
  onSelectAvatar: (newAvatar: string) => void;
  onClose: () => void;
  language?: LanguageCode;
}

export const PRESET_AVATARS = [
  {
    id: "avatar-1",
    label: "Gardener 1",
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
  },
  {
    id: "avatar-2",
    label: "Botanist 1",
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250",
  },
  {
    id: "avatar-3",
    label: "Dr. Flora",
    url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250",
  },
  {
    id: "avatar-4",
    label: "Monstera Lover",
    url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250",
  },
  {
    id: "avatar-5",
    label: "Young Gardener",
    url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250",
  },
  {
    id: "avatar-6",
    label: "Plant Parent",
    url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250",
  },
  {
    id: "avatar-7",
    label: "Lush Monstera",
    url: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=250",
  },
  {
    id: "avatar-8",
    label: "Succulent Garden",
    url: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=250",
  },
  {
    id: "avatar-9",
    label: "Sprout Life",
    url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=250",
  },
];

export const AvatarSelectorModal: React.FC<AvatarSelectorModalProps> = ({
  currentAvatar,
  onSelectAvatar,
  onClose,
  language = "en",
}) => {
  const lang = language || "en";
  const [selectedUrl, setSelectedUrl] = useState<string>(currentAvatar);
  const [customUrlInput, setCustomUrlInput] = useState<string>("");
  const [showUrlInput, setShowUrlInput] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    const reader = new FileReader();
    reader.onload = async (event) => {
      const rawBase64 = event.target?.result as string;
      if (rawBase64) {
        const compressed = await compressImage(rawBase64, 300, 300, 0.8);
        setSelectedUrl(compressed);
      }
      setIsProcessing(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (selectedUrl) {
      onSelectAvatar(selectedUrl);
    }
    onClose();
  };

  const handleApplyCustomUrl = () => {
    if (customUrlInput.trim()) {
      setSelectedUrl(customUrlInput.trim());
      setShowUrlInput(false);
      setCustomUrlInput("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl p-6 w-full max-w-md shadow-2xl relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-stone-900 dark:text-stone-50">
                {getTranslation(lang, "select_avatar")}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {getTranslation(lang, "change_avatar")}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Selected Preview */}
        <div className="flex flex-col items-center justify-center my-4">
          <div className="relative group">
            <img
              src={selectedUrl}
              alt="Avatar preview"
              className="w-24 h-24 rounded-full object-cover ring-4 ring-emerald-500/40 shadow-md transition-all"
            />
            <div className="absolute bottom-0 right-0 p-1.5 rounded-full bg-emerald-600 text-white shadow-md">
              <Check className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Custom Upload Buttons */}
        <div className="grid grid-cols-2 gap-2 my-4">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/*"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isProcessing}
            className="py-2.5 px-3 rounded-2xl bg-stone-100 dark:bg-stone-800 hover:bg-emerald-50 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200 text-xs font-semibold flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <Upload className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{getTranslation(lang, "upload_custom_photo")}</span>
          </button>

          <button
            onClick={() => setShowUrlInput(!showUrlInput)}
            className="py-2.5 px-3 rounded-2xl bg-stone-100 dark:bg-stone-800 hover:bg-emerald-50 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200 text-xs font-semibold flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <LinkIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Image URL</span>
          </button>
        </div>

        {/* Custom URL Input Field */}
        {showUrlInput && (
          <div className="mb-4 flex gap-2">
            <input
              type="text"
              value={customUrlInput}
              onChange={(e) => setCustomUrlInput(e.target.value)}
              placeholder="Paste image URL here..."
              className="flex-1 text-xs px-3.5 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              onClick={handleApplyCustomUrl}
              className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all"
            >
              Apply
            </button>
          </div>
        )}

        {/* Preset Avatars Grid */}
        <div className="mb-5">
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-2.5 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>{getTranslation(lang, "preset_avatars")}</span>
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-3 gap-3 max-h-48 overflow-y-auto pr-1">
            {PRESET_AVATARS.map((avatar) => {
              const isSelected = selectedUrl === avatar.url;
              return (
                <button
                  key={avatar.id}
                  onClick={() => setSelectedUrl(avatar.url)}
                  className={`relative p-1 rounded-2xl border transition-all flex flex-col items-center gap-1.5 ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/40 ring-2 ring-emerald-500/30"
                      : "border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700"
                  }`}
                >
                  <img
                    src={avatar.url}
                    alt={avatar.label}
                    className="w-14 h-14 rounded-xl object-cover"
                  />
                  {isSelected && (
                    <div className="absolute top-2 right-2 p-1 rounded-full bg-emerald-600 text-white shadow-sm">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center gap-2 pt-2 border-t border-stone-100 dark:border-stone-800">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-2xl border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 text-xs font-bold hover:bg-stone-100 dark:hover:bg-stone-800 transition-all"
          >
            {getTranslation(lang, "cancel")}
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-lg shadow-emerald-900/20 transition-all active:scale-95"
          >
            {getTranslation(lang, "save_changes")}
          </button>
        </div>
      </div>
    </div>
  );
};
