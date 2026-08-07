import React from "react";
import {
  Home,
  Leaf,
  BookOpen,
  Calendar,
  MessageSquareHeart,
} from "lucide-react";
import { LanguageCode } from "../types";
import { getTranslation } from "../i18n/translations";

interface BottomNavProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  pendingTaskCount?: number;
  language?: LanguageCode;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onNavigate,
  pendingTaskCount = 0,
  language = "en",
}) => {
  const navItems = [
    { id: "home", label: getTranslation(language, "nav_home"), icon: Home },
    { id: "my-plants", label: getTranslation(language, "nav_my_plants"), icon: Leaf },
    { id: "library", label: getTranslation(language, "nav_library"), icon: BookOpen },
    {
      id: "calendar",
      label: getTranslation(language, "nav_calendar"),
      icon: Calendar,
      badge: pendingTaskCount > 0 ? pendingTaskCount : undefined,
    },
    { id: "ask-vet", label: getTranslation(language, "nav_ask_vet"), icon: MessageSquareHeart },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-stone-900/95 backdrop-blur-lg border-t border-stone-200 dark:border-stone-800 px-2 py-1.5 shadow-lg transition-colors duration-200">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
                isActive
                  ? "text-emerald-800 dark:text-emerald-400 font-semibold"
                  : "text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200"
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform ${
                    isActive ? "scale-110" : ""
                  }`}
                />
                {item.badge && (
                  <span className="absolute -top-1 -right-2 bg-amber-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] tracking-tight mt-0.5">
                {item.label}
              </span>
              {isActive && (
                <div className="w-1 h-1 rounded-full bg-emerald-700 dark:bg-emerald-400 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
