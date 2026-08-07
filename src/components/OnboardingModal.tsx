import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Logo } from "./Logo";
import { LanguageCode } from "../types";
import { getTranslation } from "../i18n/translations";
import { Camera, Sparkles, CalendarCheck, ArrowRight, Check } from "lucide-react";

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: () => void;
  language?: LanguageCode;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onComplete,
  language = "en",
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const lang = language || "en";

  const slides = [
    {
      icon: Logo,
      title: getTranslation(lang, "welcome_to_verdant_vet"),
      subtitle: getTranslation(lang, "onboarding_subtitle"),
      description:
        "Instant botanical diagnostics powered by AI. Never guess why your plant's leaves are turning yellow or crispy again.",
      color: "bg-emerald-800 text-emerald-100",
      isLogo: true,
    },
    {
      icon: Camera,
      title: getTranslation(lang, "quick_ai_diagnose"),
      subtitle: getTranslation(lang, "instant_leaf_scan"),
      description:
        "Take a photo of any leaf, stem, or pest. Our computer vision analyzes symptoms, identifies diseases, pests & deficiencies with clear treatment steps.",
      color: "bg-teal-700 text-teal-100",
      isLogo: false,
    },
    {
      icon: CalendarCheck,
      title: getTranslation(lang, "care_schedule"),
      subtitle: getTranslation(lang, "botanist_247"),
      description:
        "Track health growth timelines, receive smart watering & fertilizing reminders, browse care cards, and ask Dr. Flora follow-up questions.",
      color: "bg-emerald-900 text-emerald-100",
      isLogo: false,
    },
  ];

  if (!isOpen) return null;

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-full max-w-sm bg-stone-50 dark:bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-stone-200 dark:border-stone-800 flex flex-col"
      >
        {/* Top Header / Skip */}
        <div className="flex justify-between items-center px-6 pt-5">
          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">
            {currentSlide + 1} / {slides.length}
          </span>
          <button
            onClick={onComplete}
            className="text-xs font-medium text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200 px-2 py-1 rounded-md"
          >
            {getTranslation(lang, "skip")}
          </button>
        </div>

        {/* Slide Animated Content */}
        <div className="p-6 text-center flex-1 flex flex-col items-center justify-center min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center"
            >
              {/* Icon / Branding badge */}
              <div className="mb-5 flex justify-center">
                {slide.isLogo ? (
                  <Logo size="xl" showText={false} />
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-emerald-800 text-white flex items-center justify-center shadow-lg shadow-emerald-900/20">
                    <Icon className="w-10 h-10 text-emerald-300" />
                  </div>
                )}
              </div>

              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 mb-2">
                {slide.subtitle}
              </span>

              <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-50 tracking-tight">
                {slide.title}
              </h2>

              <p className="text-stone-600 dark:text-stone-300 text-sm mt-3 leading-relaxed max-w-xs">
                {slide.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots & Footer Controls */}
        <div className="px-6 pb-6 pt-2 bg-stone-100/50 dark:bg-stone-800/30 border-t border-stone-200/50 dark:border-stone-800 flex items-center justify-between">
          {/* Progress Indicators */}
          <div className="flex gap-1.5">
            {slides.map((_, idx) => (
              <div
                key={idx}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentSlide
                    ? "w-6 bg-emerald-700"
                    : "w-2 bg-stone-300 dark:bg-stone-700"
                }`}
              />
            ))}
          </div>

          {/* Action Button */}
          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold shadow-md transition-all active:scale-95"
          >
            {currentSlide === slides.length - 1 ? (
              <>
                <span>{getTranslation(lang, "get_started")}</span>
                <Check className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>{getTranslation(lang, "next")}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
