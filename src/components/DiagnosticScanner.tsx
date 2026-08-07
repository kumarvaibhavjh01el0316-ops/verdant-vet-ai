import React, { useState, useRef, useEffect } from "react";
import { Camera, Upload, RefreshCw, Sparkles, Image as ImageIcon, AlertCircle, X, Check, Leaf } from "lucide-react";
import { motion } from "motion/react";
import { compressImage } from "../utils/imageUtils";
import { Plant, LanguageCode } from "../types";
import { getTranslation } from "../i18n/translations";

interface DiagnosticScannerProps {
  onScanComplete: (imageBase64: string, contextNote: string) => void;
  isAnalyzing: boolean;
  savedPlants?: Plant[];
  selectedSavedPlant?: Plant | null;
  onSelectSavedPlant?: (plant: Plant | null) => void;
  language?: LanguageCode;
}

export const DiagnosticScanner: React.FC<DiagnosticScannerProps> = ({
  onScanComplete,
  isAnalyzing,
  savedPlants = [],
  selectedSavedPlant = null,
  onSelectSavedPlant,
  language = "en",
}) => {
  const lang = language || "en";
  const [selectedImage, setSelectedImage] = useState<string | null>(
    selectedSavedPlant?.image || null
  );
  const [contextNote, setContextNote] = useState<string>(
    selectedSavedPlant
      ? `Plant: ${selectedSavedPlant.name} (${selectedSavedPlant.species}) in ${selectedSavedPlant.location}. Current Health: ${selectedSavedPlant.healthStatus}.`
      : ""
  );
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync when selectedSavedPlant changes externally
  useEffect(() => {
    if (selectedSavedPlant) {
      if (selectedSavedPlant.image) {
        setSelectedImage(selectedSavedPlant.image);
      }
      setContextNote(
        `Plant: ${selectedSavedPlant.name} (${selectedSavedPlant.species}) in ${selectedSavedPlant.location}. Current Health: ${selectedSavedPlant.healthStatus}.`
      );
    }
  }, [selectedSavedPlant]);

  const handlePickSavedPlant = (plant: Plant) => {
    if (onSelectSavedPlant) {
      onSelectSavedPlant(plant);
    }
    if (plant.image) {
      setSelectedImage(plant.image);
    }
    setContextNote(
      `Plant: ${plant.name} (${plant.species}) in ${plant.location}. Current Health: ${plant.healthStatus}.`
    );
  };

  const handleClearSavedPlant = () => {
    if (onSelectSavedPlant) {
      onSelectSavedPlant(null);
    }
    setSelectedImage(null);
    setContextNote("");
  };

  // Sample Photos for quick testing
  const samplePhotos = [
    {
      label: "Spider Mites (Monstera)",
      url: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=600",
      note: "Tiny yellow dots under leaves with fine webbing",
    },
    {
      label: "Brown Spots (Fiddle Leaf)",
      url: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=600",
      note: "Lower leaves turning brown and dropping",
    },
    {
      label: "Crispy Tips (Peace Lily)",
      url: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?auto=format&fit=crop&q=80&w=600",
      note: "Black crispy leaf margins and tips",
    },
    {
      label: "Yellow Leaves (Pothos)",
      url: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=600",
      note: "Older leaves turning pale yellow",
    },
  ];

  // Start Camera
  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err: any) {
      console.warn("Camera access denied or unmounted:", err);
      setCameraError(
        "Camera stream unavailable. Please upload a photo or select a sample image below."
      );
      setCameraActive(false);
    }
  };

  // Stop Camera
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  // Capture Frame from Video
  const capturePhoto = async () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.7);
      const compressed = await compressImage(dataUrl, 600, 600, 0.7);
      setSelectedImage(compressed);
      stopCamera();
    }
  };

  // Handle File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const raw = reader.result as string;
        const compressed = await compressImage(raw, 600, 600, 0.7);
        setSelectedImage(compressed);
      };
      reader.readAsDataURL(file);
    }
  };

  // Convert Sample Image URL to Base64
  const selectSample = async (url: string, note: string) => {
    setContextNote(note);
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(blob);
    } catch (_) {
      setSelectedImage(url);
    }
  };

  const handleSubmit = () => {
    if (selectedImage) {
      onScanComplete(selectedImage, contextNote);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-white dark:bg-stone-900 rounded-3xl p-5 shadow-xl border border-stone-200 dark:border-stone-800 transition-all">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-50 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            {getTranslation(lang, "ai_plant_doctor")}
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
            {getTranslation(lang, "diagnose_subtitle")}
          </p>
        </div>
      </div>

      {/* Saved Plants Buttons Section */}
      {savedPlants && savedPlants.length > 0 && (
        <div className="mb-4 p-3 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{getTranslation(lang, "select_plant")}:</span>
            </span>
            {selectedSavedPlant && (
              <button
                type="button"
                onClick={handleClearSavedPlant}
                className="text-[11px] font-semibold text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 underline"
              >
                {getTranslation(lang, "clear_filters")}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {savedPlants.map((plant) => {
              const isSelected = selectedSavedPlant?.id === plant.id;
              return (
                <button
                  key={plant.id}
                  type="button"
                  onClick={() => handlePickSavedPlant(plant)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 border ${
                    isSelected
                      ? "bg-emerald-800 text-white border-emerald-700 shadow-md ring-2 ring-emerald-500/50"
                      : "bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-200 border-stone-200 dark:border-stone-700 hover:border-emerald-500"
                  }`}
                >
                  {plant.image ? (
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="w-6 h-6 rounded-lg object-cover border border-stone-200 dark:border-stone-700"
                    />
                  ) : (
                    <span className="text-base">🪴</span>
                  )}
                  <div className="text-left">
                    <p className="font-bold leading-none truncate max-w-[110px]">{plant.name}</p>
                    <p className={`text-[10px] mt-0.5 ${isSelected ? "text-emerald-200" : "text-stone-400"}`}>
                      {plant.species}
                    </p>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-emerald-300 ml-1" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Primary Scanner Viewport / Preview */}
      <div className="relative w-full aspect-square max-h-[380px] bg-stone-900 rounded-2xl overflow-hidden border-2 border-dashed border-emerald-700/40 flex items-center justify-center group shadow-inner">
        {/* Case 1: Camera Active */}
        {cameraActive ? (
          <div className="relative w-full h-full">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
            {/* Viewfinder Target Overlay */}
            <div className="absolute inset-8 border-2 border-emerald-400/80 rounded-2xl pointer-events-none flex items-center justify-center">
              <div className="w-12 h-12 border-t-2 border-l-2 border-emerald-400 absolute top-0 left-0 rounded-tl-xl" />
              <div className="w-12 h-12 border-t-2 border-r-2 border-emerald-400 absolute top-0 right-0 rounded-tr-xl" />
              <div className="w-12 h-12 border-b-2 border-l-2 border-emerald-400 absolute bottom-0 left-0 rounded-bl-xl" />
              <div className="w-12 h-12 border-b-2 border-r-2 border-emerald-400 absolute bottom-0 right-0 rounded-br-xl" />
              <p className="text-[11px] font-medium text-emerald-200 bg-black/60 px-2 py-1 rounded-full backdrop-blur-sm">
                Center leaf symptoms in frame
              </p>
            </div>

            {/* Camera Controls */}
            <div className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-4">
              <button
                onClick={stopCamera}
                className="p-3 rounded-full bg-stone-800/80 text-white hover:bg-stone-700 backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>
              <button
                onClick={capturePhoto}
                className="p-4 rounded-full bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg ring-4 ring-white/30 transform active:scale-95 transition-all"
              >
                <Camera className="w-7 h-7" />
              </button>
            </div>
          </div>
        ) : selectedImage ? (
          /* Case 2: Selected Image Preview */
          <div className="relative w-full h-full">
            <img
              src={selectedImage}
              alt="Plant to analyze"
              className="w-full h-full object-cover"
            />

            {/* Laser Grid Scanning Effect when Analyzing */}
            {isAnalyzing && (
              <div className="absolute inset-0 bg-emerald-900/20 backdrop-blur-[1px] flex flex-col items-center justify-center">
                <motion.div
                  animate={{ y: ["-100%", "100%"] }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut",
                  }}
                  className="w-full h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#34d399]"
                />
                <div className="absolute bottom-6 bg-stone-900/90 text-emerald-300 border border-emerald-500/40 px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 shadow-xl backdrop-blur-md">
                  <RefreshCw className="w-4 h-4 animate-spin text-emerald-400" />
                  <span>{getTranslation(lang, "analyzing_plant")}</span>
                </div>
              </div>
            )}

            {!isAnalyzing && (
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-3 right-3 p-2 bg-stone-900/70 text-white rounded-full hover:bg-stone-900 backdrop-blur-sm transition-colors"
                title="Remove photo"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        ) : (
          /* Case 3: Initial Dropzone Options */
          <div className="p-6 text-center flex flex-col items-center justify-center text-stone-300">
            <div className="w-16 h-16 rounded-full bg-emerald-900/50 text-emerald-400 flex items-center justify-center mb-3 ring-8 ring-emerald-900/20">
              <Camera className="w-8 h-8" />
            </div>

            <p className="text-sm font-semibold text-stone-100">
              {getTranslation(lang, "drag_drop_photo")}
            </p>
            <p className="text-xs text-stone-400 mt-1 max-w-xs">
              {getTranslation(lang, "browse_files")}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
              <button
                onClick={startCamera}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md active:scale-95"
              >
                <Camera className="w-4 h-4" />
                <span>{getTranslation(lang, "take_photo")}</span>
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold flex items-center gap-1.5 border border-stone-700 transition-all active:scale-95"
              >
                <Upload className="w-4 h-4" />
                <span>{getTranslation(lang, "upload_photo")}</span>
              </button>
            </div>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden"
            />
          </div>
        )}
      </div>

      {cameraError && (
        <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>{cameraError}</span>
        </div>
      )}

      {/* Quick Sample Presets */}
      {!selectedImage && !cameraActive && (
        <div className="mt-4">
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-2 flex items-center justify-between">
            <span>Or try with a sample plant issue:</span>
          </p>
          <div className="grid grid-cols-2 gap-2">
            {samplePhotos.map((s, idx) => (
              <button
                key={idx}
                onClick={() => selectSample(s.url, s.note)}
                className="flex items-center gap-2 p-2 rounded-xl bg-stone-100 dark:bg-stone-800/60 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 border border-stone-200 dark:border-stone-700/60 text-left transition-all text-xs group"
              >
                <img
                  src={s.url}
                  alt={s.label}
                  className="w-9 h-9 rounded-lg object-cover group-hover:scale-105 transition-transform"
                />
                <span className="font-medium text-stone-700 dark:text-stone-300 truncate">
                  {s.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Optional Context Input */}
      {selectedImage && !isAnalyzing && (
        <div className="mt-4">
          <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
            {getTranslation(lang, "optional_context")}
          </label>
          <input
            type="text"
            value={contextNote}
            onChange={(e) => setContextNote(e.target.value)}
            placeholder={getTranslation(lang, "optional_context")}
            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          <button
            onClick={handleSubmit}
            disabled={isAnalyzing}
            className="w-full mt-3 py-3 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>{getTranslation(lang, "quick_diagnose")}</span>
          </button>
        </div>
      )}
    </div>
  );
};
