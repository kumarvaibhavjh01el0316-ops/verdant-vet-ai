import React from "react";
import { Logo } from "./Logo";
import { User } from "lucide-react";
import { UserProfile, LanguageCode } from "../types";
import { LanguageSelector } from "./LanguageSelector";

interface HeaderProps {
  user: UserProfile;
  onToggleDarkMode: () => void;
  onNavigate: (tab: string) => void;
  onSelectLanguage: (lang: LanguageCode) => void;
  activeTab: string;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  onNavigate,
  onSelectLanguage,
}) => {
  const lang = user.language || "en";

  return (
    <header className="sticky top-0 z-30 w-full bg-stone-50/90 dark:bg-stone-900/90 backdrop-blur-md border-b border-stone-200/60 dark:border-stone-800 transition-colors duration-200 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => onNavigate("home")}
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl"
        >
          <Logo size="md" />
        </button>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Picker Dropdown */}
          <LanguageSelector
            currentLanguage={lang}
            onSelectLanguage={onSelectLanguage}
            variant="dropdown"
          />

          {/* User Profile Access */}
          <button
            onClick={() => onNavigate("settings")}
            className="relative p-0.5 rounded-full ring-2 ring-emerald-600/30 hover:ring-emerald-600 transition-all focus:outline-none"
            title="Settings & Profile"
          >
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-7 h-7 rounded-full object-cover"
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center text-emerald-800 dark:text-emerald-200">
                <User className="w-4 h-4" />
              </div>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
