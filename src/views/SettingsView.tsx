import React, { useState } from "react";
import { UserProfile, LanguageCode } from "../types";
import { Logo } from "../components/Logo";
import { LanguageSelector } from "../components/LanguageSelector";
import { AvatarSelectorModal } from "../components/AvatarSelectorModal";
import { getTranslation } from "../i18n/translations";
import {
  User,
  Moon,
  Sun,
  Bell,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Award,
  BookOpen,
  Globe,
  Camera,
} from "lucide-react";

interface SettingsViewProps {
  user: UserProfile;
  onUpdateUser: (updated: Partial<UserProfile>) => void;
  onResetData: () => void;
  onShowOnboarding: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  user,
  onUpdateUser,
  onResetData,
  onShowOnboarding,
}) => {
  const lang = user.language || "en";
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  return (
    <div className="max-w-xl mx-auto space-y-6 pb-12">
      {/* Profile Header */}
      <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 border border-stone-200 dark:border-stone-800 shadow-sm flex items-center gap-4">
        <div className="relative group cursor-pointer" onClick={() => setShowAvatarModal(true)}>
          <img
            src={user.avatar}
            alt={user.name}
            className="w-16 h-16 rounded-2xl object-cover ring-4 ring-emerald-600/30 shrink-0 transition-opacity group-hover:opacity-85"
          />
          <div className="absolute -bottom-1 -right-1 p-1.5 rounded-xl bg-emerald-700 text-white shadow-md border-2 border-white dark:border-stone-900 transition-transform group-hover:scale-110">
            <Camera className="w-3.5 h-3.5" />
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-stone-900 dark:text-stone-50">
              {user.name}
            </h2>
            <button
              onClick={() => setShowAvatarModal(true)}
              className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-800 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60 transition-all active:scale-95 flex items-center gap-1.5"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{getTranslation(lang, "change_avatar")}</span>
            </button>
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              {user.gardenLevel}
            </span>
          </div>
        </div>
      </div>

      {/* Language Section */}
      <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 border border-stone-200 dark:border-stone-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300">
            {getTranslation(lang, "app_language")}
          </h3>
        </div>
        <p className="text-xs text-stone-500 dark:text-stone-400">
          Choose your preferred interface language. Diagnoses and AI chat responses will also match your selection.
        </p>

        <LanguageSelector
          currentLanguage={lang}
          onSelectLanguage={(newLang: LanguageCode) =>
            onUpdateUser({ language: newLang })
          }
          variant="grid"
        />
      </div>

      {/* Profile Preferences */}
      <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 border border-stone-200 dark:border-stone-800 shadow-sm space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">
          {getTranslation(lang, "preferences_settings")}
        </h3>

        {/* User Name Edit */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-stone-800">
          <span className="text-xs font-semibold text-stone-800 dark:text-stone-200">
            {getTranslation(lang, "gardener_name")}
          </span>
          <input
            type="text"
            value={user.name}
            onChange={(e) => onUpdateUser({ name: e.target.value })}
            className="text-xs px-3 py-1.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-right focus:outline-none"
          />
        </div>

        {/* Garden Level */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-stone-800">
          <span className="text-xs font-semibold text-stone-800 dark:text-stone-200">
            {getTranslation(lang, "experience_level")}
          </span>
          <select
            value={user.gardenLevel}
            onChange={(e) =>
              onUpdateUser({
                gardenLevel: e.target.value as UserProfile["gardenLevel"],
              })
            }
            className="text-xs px-3 py-1.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none"
          >
            <option value="Beginner">Beginner Gardener</option>
            <option value="Plant Parent">Plant Parent</option>
            <option value="Master Botanist">Master Botanist</option>
          </select>
        </div>

        {/* Dark Mode Toggle */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-2 text-xs font-semibold text-stone-800 dark:text-stone-200">
            {user.darkMode ? (
              <Moon className="w-4 h-4 text-emerald-400" />
            ) : (
              <Sun className="w-4 h-4 text-amber-500" />
            )}
            <span>{getTranslation(lang, "dark_theme")}</span>
          </div>
          <button
            onClick={() => onUpdateUser({ darkMode: !user.darkMode })}
            className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center ${
              user.darkMode ? "bg-emerald-700 justify-end" : "bg-stone-300 justify-start"
            }`}
          >
            <div className="w-4 h-4 rounded-full bg-white shadow-md" />
          </button>
        </div>

        {/* Reminders Notifications */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-stone-800 dark:text-stone-200">
            <Bell className="w-4 h-4 text-emerald-600" />
            <span>{getTranslation(lang, "care_notifications")}</span>
          </div>
          <button
            onClick={() => onUpdateUser({ notifications: !user.notifications })}
            className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center ${
              user.notifications
                ? "bg-emerald-700 justify-end"
                : "bg-stone-300 justify-start"
            }`}
          >
            <div className="w-4 h-4 rounded-full bg-white shadow-md" />
          </button>
        </div>
      </div>

      {/* App Info & Onboarding Replay */}
      <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 border border-stone-200 dark:border-stone-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <Logo size="md" />
          <span className="text-xs text-stone-400">{getTranslation(lang, "version")}</span>
        </div>

        <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
          Verdant Vet combines computer vision and botanical pathology models to deliver accurate plant health diagnosis, care schedules, and treatment advice.
        </p>

        <div className="flex flex-col gap-2 pt-2">
          <button
            onClick={onShowOnboarding}
            className="w-full py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span>{getTranslation(lang, "replay_onboarding")}</span>
          </button>

          <button
            onClick={onResetData}
            className="w-full py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{getTranslation(lang, "reset_demo_data")}</span>
          </button>
        </div>
      </div>

      {showAvatarModal && (
        <AvatarSelectorModal
          currentAvatar={user.avatar}
          onSelectAvatar={(newAvatar) => onUpdateUser({ avatar: newAvatar })}
          onClose={() => setShowAvatarModal(false)}
          language={lang}
        />
      )}
    </div>
  );
};
