import React, { useState } from "react";
import { CareTask, Plant, LanguageCode } from "../types";
import { getTranslation } from "../i18n/translations";
import { Calendar as CalendarIcon, CheckCircle2, Circle, Droplets, Sparkles, Filter, Plus } from "lucide-react";

interface CalendarViewProps {
  tasks: CareTask[];
  plants: Plant[];
  onCompleteTask: (taskId: string) => void;
  onAddTask: (task: Omit<CareTask, "id">) => void;
  language?: LanguageCode;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  tasks,
  plants,
  onCompleteTask,
  onAddTask,
  language = "en",
}) => {
  const [filterType, setFilterType] = useState<string>("all");
  const [showAddModal, setShowAddModal] = useState(false);

  const lang = language || "en";

  // New task state
  const [selectedPlantId, setSelectedPlantId] = useState(plants[0]?.id || "");
  const [taskType, setTaskType] = useState<CareTask["taskType"]>("water");
  const [dueDate, setDueDate] = useState("2026-08-05");

  const filteredTasks = tasks.filter((t) => {
    if (filterType === "pending") return !t.completed;
    if (filterType === "completed") return t.completed;
    if (filterType === "water") return t.taskType === "water";
    if (filterType === "fertilize") return t.taskType === "fertilize";
    return true;
  });

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    const targetId = selectedPlantId || plants[0]?.id;
    const plant = plants.find((p) => p.id === targetId) || plants[0];
    if (!plant) return;

    onAddTask({
      plantId: plant.id,
      plantName: plant.name,
      plantImage: plant.image,
      taskType,
      dueDate,
      completed: false,
    });

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-50 flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            {getTranslation(lang, "care_calendar")}
          </h1>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
            {getTranslation(lang, "calendar_subtitle")}
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-md transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>{getTranslation(lang, "add_care_reminder")}</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {[
          { id: "all", label: getTranslation(lang, "all_tasks") },
          { id: "pending", label: getTranslation(lang, "pending_upcoming") },
          { id: "completed", label: getTranslation(lang, "completed") },
          { id: "water", label: getTranslation(lang, "watering_only") },
          { id: "fertilize", label: getTranslation(lang, "fertilizing_only") },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterType(tab.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              filterType === tab.id
                ? "bg-emerald-800 text-white shadow-sm"
                : "bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Task Cards List */}
      <div className="space-y-3">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`p-4 rounded-3xl bg-white dark:bg-stone-900 border transition-all flex items-center justify-between gap-4 shadow-sm ${
                task.completed
                  ? "border-stone-200 dark:border-stone-800 opacity-60"
                  : "border-stone-200/80 dark:border-stone-800 hover:border-emerald-500"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={task.plantImage}
                  alt={task.plantName}
                  className="w-12 h-12 rounded-2xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <h3
                    className={`text-sm font-bold truncate ${
                      task.completed
                        ? "line-through text-stone-400 dark:text-stone-500"
                        : "text-stone-900 dark:text-stone-100"
                    }`}
                  >
                    {task.plantName}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                    <span className="capitalize font-semibold text-emerald-700 dark:text-emerald-400">
                      {task.taskType}
                    </span>
                    <span>•</span>
                    <span>
                      {task.dueDate === "2026-08-05" ? getTranslation(lang, "due_today") : task.dueDate}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onCompleteTask(task.id)}
                className={`p-2.5 rounded-2xl transition-all flex items-center gap-1.5 text-xs font-bold shrink-0 ${
                  task.completed
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                    : "bg-emerald-800 hover:bg-emerald-900 text-white shadow-sm"
                }`}
              >
                {task.completed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{getTranslation(lang, "done")}</span>
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4 text-emerald-300" />
                    <span>{getTranslation(lang, "mark_complete")}</span>
                  </>
                )}
              </button>
            </div>
          ))
        ) : (
          <div className="text-center py-12 px-4 bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800 space-y-2">
            <CalendarIcon className="w-8 h-8 text-stone-400 mx-auto" />
            <h3 className="text-sm font-bold text-stone-800 dark:text-stone-200">
              No tasks found for this filter
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Your plants are well cared for!
            </p>
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white dark:bg-stone-900 rounded-3xl p-6 shadow-2xl border border-stone-200 dark:border-stone-800 space-y-4">
            <h3 className="text-lg font-bold text-stone-900 dark:text-stone-50">
              {getTranslation(lang, "add_custom_task")}
            </h3>

            <form onSubmit={handleCreateTask} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {getTranslation(lang, "select_plant")}
                </label>
                <select
                  value={selectedPlantId}
                  onChange={(e) => setSelectedPlantId(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                >
                  {plants.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.species})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {getTranslation(lang, "task_type")}
                </label>
                <select
                  value={taskType}
                  onChange={(e) =>
                    setTaskType(e.target.value as CareTask["taskType"])
                  }
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                >
                  <option value="water">{getTranslation(lang, "watering")}</option>
                  <option value="fertilize">{getTranslation(lang, "fertilize_now")}</option>
                  <option value="mist">Misting / Humidity</option>
                  <option value="prune">Pruning & Trimming</option>
                  <option value="repot">Repotting</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {getTranslation(lang, "due_date")}
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-stone-600 dark:text-stone-400"
                >
                  {getTranslation(lang, "cancel")}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-800 text-white text-xs font-bold shadow-md"
                >
                  {getTranslation(lang, "save_task")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
