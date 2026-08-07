import React from "react";
import { Plant, CareTask, DiagnosisResult, UserProfile } from "../types";
import {
  Camera,
  Plus,
  Sparkles,
  Droplets,
  Calendar,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  BookOpen,
  MessageSquareHeart,
  ChevronRight,
} from "lucide-react";
import { PlantCard } from "../components/PlantCard";
import { PlantHealthCard } from "../components/PlantHealthCard";
import { getTranslation } from "../i18n/translations";

interface HomeViewProps {
  user: UserProfile;
  plants: Plant[];
  pendingTasks: CareTask[];
  recentDiagnoses: DiagnosisResult[];
  onNavigate: (tab: string) => void;
  onSelectPlant: (plant: Plant) => void;
  onWaterPlant: (plantId: string) => void;
  onCompleteTask: (taskId: string) => void;
  onDiagnosePlant?: (plant: Plant) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  user,
  plants,
  pendingTasks,
  recentDiagnoses,
  onNavigate,
  onSelectPlant,
  onWaterPlant,
  onCompleteTask,
  onDiagnosePlant,
}) => {
  const lang = user?.language || "en";

  // Metric counts
  const healthyCount = (plants || []).filter((p) => p && p.healthStatus === "Healthy").length;
  const careNeededCount = (plants || []).filter((p) => p && p.healthStatus !== "Healthy").length;

  return (
    <div className="space-y-6 pb-12">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-950 text-white p-6 shadow-xl border border-emerald-700/30">
        <div className="relative z-10 max-w-lg">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
              {getTranslation(lang, "welcome_back")}
            </span>
            <span className="text-xs text-emerald-200/80">• {user.gardenLevel}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {getTranslation(lang, "hi_user")}, {user.name}! 🌿
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/90 mt-1.5 leading-relaxed">
            Your plants are looking great today. You have{" "}
            <span className="font-bold text-amber-300">
              {pendingTasks.length} {getTranslation(lang, "tasks_scheduled")}
            </span>
          </p>

          {/* Quick Primary Diagnose CTA Button */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate("diagnose")}
              className="px-5 py-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-emerald-950/40 flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
            >
              <Camera className="w-4 h-4 text-emerald-950" />
              <span>{getTranslation(lang, "diagnose_now")}</span>
            </button>

            <button
              onClick={() => onNavigate("ask-vet")}
              className="px-4 py-3 rounded-2xl bg-emerald-900/80 hover:bg-emerald-900 text-emerald-100 border border-emerald-600/40 font-semibold text-xs sm:text-sm flex items-center gap-1.5 backdrop-blur-md transition-all"
            >
              <MessageSquareHeart className="w-4 h-4 text-emerald-300" />
              <span>{getTranslation(lang, "ask_dr_flora")}</span>
            </button>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute -right-8 -bottom-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Animated Plant Health Card */}
      <PlantHealthCard
        user={user}
        plants={plants}
        onDiagnosePlant={onDiagnosePlant}
        onSelectPlantDetail={onSelectPlant}
      />

      {/* Quick Action Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => onNavigate("diagnose")}
          className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-left hover:border-emerald-500 transition-all shadow-sm group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <Camera className="w-5 h-5" />
          </div>
          <h3 className="text-xs font-bold text-stone-900 dark:text-stone-100">
            {getTranslation(lang, "quick_ai_diagnose")}
          </h3>
          <p className="text-[10px] text-stone-500 dark:text-stone-400 mt-0.5">
            {getTranslation(lang, "instant_leaf_scan")}
          </p>
        </button>

        <button
          onClick={() => onNavigate("library")}
          className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-left hover:border-emerald-500 transition-all shadow-sm group"
        >
          <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <BookOpen className="w-5 h-5" />
          </div>
          <h3 className="text-xs font-bold text-stone-900 dark:text-stone-100">
            {getTranslation(lang, "plant_library")}
          </h3>
          <p className="text-[10px] text-stone-500 dark:text-stone-400 mt-0.5">
            {getTranslation(lang, "care_guides")}
          </p>
        </button>

        <button
          onClick={() => onNavigate("calendar")}
          className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-left hover:border-emerald-500 transition-all shadow-sm group"
        >
          <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <Calendar className="w-5 h-5" />
          </div>
          <h3 className="text-xs font-bold text-stone-900 dark:text-stone-100">
            {getTranslation(lang, "care_schedule")}
          </h3>
          <p className="text-[10px] text-stone-500 dark:text-stone-400 mt-0.5">
            {pendingTasks.length} pending
          </p>
        </button>

        <button
          onClick={() => onNavigate("ask-vet")}
          className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-left hover:border-emerald-500 transition-all shadow-sm group"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <MessageSquareHeart className="w-5 h-5" />
          </div>
          <h3 className="text-xs font-bold text-stone-900 dark:text-stone-100">
            {getTranslation(lang, "ask_dr_flora")}
          </h3>
          <p className="text-[10px] text-stone-500 dark:text-stone-400 mt-0.5">
            {getTranslation(lang, "botanist_247")}
          </p>
        </button>
      </div>

      {/* Pending Tasks Section */}
      {pendingTasks.length > 0 && (
        <div className="bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 rounded-3xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <Droplets className="w-4 h-4 text-amber-600" />
              <span>{getTranslation(lang, "pending_reminders")} ({pendingTasks.length})</span>
            </h2>

            <button
              onClick={() => onNavigate("calendar")}
              className="text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline flex items-center gap-0.5"
            >
              <span>{getTranslation(lang, "view_all")}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2">
            {pendingTasks.slice(0, 3).map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-stone-800 border border-stone-200/60 dark:border-stone-700 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={task.plantImage}
                    alt={task.plantName}
                    className="w-10 h-10 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100">
                      {task.plantName}
                    </h4>
                    <p className="text-[11px] text-amber-700 dark:text-amber-400 capitalize">
                      {task.taskType} • Due {task.dueDate === "2026-08-05" ? "Today" : task.dueDate}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onCompleteTask(task.id)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold shadow-sm transition-all active:scale-95"
                >
                  {getTranslation(lang, "mark_done")}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* My Plants Collection Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-stone-900 dark:text-stone-50">
              {getTranslation(lang, "my_plants")} ({plants.length})
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {healthyCount} {getTranslation(lang, "healthy_count")} • {careNeededCount} {getTranslation(lang, "in_care_count")}
            </p>
          </div>

          <button
            onClick={() => onNavigate("my-plants")}
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <span>{getTranslation(lang, "view_all")}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {plants.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {plants.slice(0, 4).map((plant) => (
              <PlantCard
                key={plant.id}
                plant={plant}
                onSelect={onSelectPlant}
                onWaterNow={onWaterPlant}
                language={lang}
              />
            ))}
          </div>
        ) : (
          <div className="text-center p-8 bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800">
            <p className="text-sm font-semibold text-stone-600 dark:text-stone-400">
              {getTranslation(lang, "no_plants_yet")}
            </p>
            <p className="text-xs text-stone-400 mt-1 mb-4">
              {getTranslation(lang, "no_plants_desc")}
            </p>
            <button
              onClick={() => onNavigate("diagnose")}
              className="px-4 py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-bold shadow-md"
            >
              {getTranslation(lang, "scan_plant_photo")}
            </button>
          </div>
        )}
      </div>

      {/* Daily Plant Doctor Tip Banner */}
      <div className="p-5 rounded-3xl bg-stone-100 dark:bg-stone-800/60 border border-stone-200/80 dark:border-stone-700 flex items-start gap-3">
        <div className="p-2.5 rounded-2xl bg-emerald-800 text-emerald-200 shrink-0">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400 mb-0.5">
            {getTranslation(lang, "doctor_tip_title")}
          </h3>
          <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed font-medium">
            "{getTranslation(lang, "doctor_tip_content")}"
          </p>
        </div>
      </div>
    </div>
  );
};
