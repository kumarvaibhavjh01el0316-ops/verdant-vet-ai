import React, { useState, useEffect } from "react";
import {
  Plant,
  LibraryPlant,
  CareTask,
  DiagnosisResult,
  UserProfile,
  HealthLog,
} from "./types";
import {
  initialUserProfile,
  initialLibraryPlants,
  initialMyPlants,
  initialCareTasks,
  initialSampleDiagnoses,
} from "./data/initialData";
import { safeSetItem, safeGetItem } from "./utils/storageUtils";

import { Header } from "./components/Header";
import { BottomNav } from "./components/BottomNav";
import { OnboardingModal } from "./components/OnboardingModal";
import { PlantDetailModal } from "./components/PlantDetailModal";

import { HomeView } from "./views/HomeView";
import { DiagnoseView } from "./views/DiagnoseView";
import { MyPlantsView } from "./views/MyPlantsView";
import { LibraryView } from "./views/LibraryView";
import { CalendarView } from "./views/CalendarView";
import { AskVetView } from "./views/AskVetView";
import { SettingsView } from "./views/SettingsView";

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>("home");

  // User Profile
  const [user, setUser] = useState<UserProfile>(() => {
    const parsed = safeGetItem<UserProfile | null>("verdant_vet_user", null);
    if (parsed && typeof parsed === "object") {
      if (!parsed.language) parsed.language = "en";
      return { ...initialUserProfile, ...parsed };
    }
    return initialUserProfile;
  });

  // Onboarding
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    try {
      return localStorage.getItem("verdant_vet_onboarding_seen") !== "true";
    } catch {
      return false;
    }
  });

  // Plants Collection
  const [plants, setPlants] = useState<Plant[]>(() => {
    const parsed = safeGetItem<Plant[] | null>("verdant_vet_plants", null);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    return initialMyPlants;
  });

  // Care Tasks
  const [tasks, setTasks] = useState<CareTask[]>(() => {
    const parsed = safeGetItem<CareTask[] | null>("verdant_vet_tasks", null);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    return initialCareTasks;
  });

  // Recent Diagnoses
  const [recentDiagnoses, setRecentDiagnoses] = useState<DiagnosisResult[]>(() => {
    const parsed = safeGetItem<DiagnosisResult[] | null>("verdant_vet_diagnoses", null);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    return initialSampleDiagnoses;
  });

  // Selected Plant Modal
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);

  // Pre-selected Plant for AI Diagnosis
  const [selectedPlantForDiagnosis, setSelectedPlantForDiagnosis] = useState<Plant | null>(null);

  // Chat Context from Diagnosis
  const [chatContextNote, setChatContextNote] = useState<string | undefined>(
    undefined
  );

  // Sync dark mode class
  useEffect(() => {
    if (user.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    safeSetItem("verdant_vet_user", JSON.stringify(user));
  }, [user]);

  // Sync local storage for data
  useEffect(() => {
    safeSetItem("verdant_vet_plants", JSON.stringify(plants));
  }, [plants]);

  useEffect(() => {
    safeSetItem("verdant_vet_tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    safeSetItem("verdant_vet_diagnoses", JSON.stringify(recentDiagnoses));
  }, [recentDiagnoses]);

  // Handlers
  const handleToggleDarkMode = () => {
    setUser((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const handleUpdateUser = (updated: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updated }));
  };

  const handleCompleteOnboarding = () => {
    safeSetItem("verdant_vet_onboarding_seen", "true");
    setShowOnboarding(false);
  };

  // Water Plant Handler
  const handleWaterPlant = (plantId: string) => {
    const todayIso = new Date().toISOString();
    setPlants((prev) =>
      prev.map((p) => {
        if (p.id === plantId) {
          const updatedLogs: HealthLog[] = [
            {
              id: Date.now().toString(),
              date: todayIso.split("T")[0],
              notes: "Watered thoroughly until drainage drips.",
              status: p.healthStatus,
            },
            ...(p.healthLogs || []),
          ];

          return {
            ...p,
            lastWatered: todayIso,
            healthLogs: updatedLogs,
          };
        }
        return p;
      })
    );

    // Also mark corresponding task complete if exists
    setTasks((prev) =>
      prev.map((t) =>
        t.plantId === plantId && t.taskType === "water"
          ? { ...t, completed: true, completedDate: todayIso.split("T")[0] }
          : t
      )
    );
  };

  // Fertilize Plant Handler
  const handleFertilizePlant = (plantId: string) => {
    const todayIso = new Date().toISOString();
    setPlants((prev) =>
      prev.map((p) => {
        if (p.id === plantId) {
          const updatedLogs: HealthLog[] = [
            {
              id: Date.now().toString(),
              date: todayIso.split("T")[0],
              notes: "Applied organic liquid plant food.",
              status: p.healthStatus,
            },
            ...(p.healthLogs || []),
          ];

          return {
            ...p,
            lastFertilized: todayIso,
            healthLogs: updatedLogs,
          };
        }
        return p;
      })
    );
  };

  // Add Health Log Entry
  const handleAddHealthLog = (plantId: string, logData: Omit<HealthLog, "id">) => {
    const newLog: HealthLog = {
      id: Date.now().toString(),
      ...logData,
    };

    setPlants((prev) =>
      prev.map((p) => {
        if (p.id === plantId) {
          return {
            ...p,
            healthStatus: logData.status,
            healthLogs: [newLog, ...(p.healthLogs || [])],
          };
        }
        return p;
      })
    );

    // Update active modal selected plant state
    if (selectedPlant && selectedPlant.id === plantId) {
      setSelectedPlant((prev) =>
        prev
          ? {
              ...prev,
              healthStatus: logData.status,
              healthLogs: [newLog, ...(prev.healthLogs || [])],
            }
          : null
      );
    }
  };

  // Save Diagnosis Result to My Plants
  const handleSaveDiagnosisToMyPlants = (diagnosis: DiagnosisResult) => {
    const newPlant: Plant = {
      id: "plant-" + Date.now(),
      name: diagnosis.plantName,
      species: diagnosis.plantName,
      nickname: diagnosis.plantName + " (Saved Diagnosis)",
      location: "Indoor Garden",
      image:
        diagnosis.imageUrl ||
        "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=600",
      healthStatus: diagnosis.severity,
      healthScore:
        diagnosis.severity === "Healthy"
          ? 95
          : diagnosis.severity === "Mild"
          ? 82
          : diagnosis.severity === "Moderate"
          ? 68
          : 45,
      lastWatered: new Date().toISOString(),
      waterIntervalDays: 7,
      lastFertilized: new Date().toISOString(),
      fertilizeIntervalDays: 30,
      addedDate: new Date().toISOString(),
      notes: `${diagnosis.condition}: ${diagnosis.diseaseOrPest}. Recommended treatment: ${(diagnosis.treatmentSteps || []).join(
        " "
      )}`,
      healthLogs: [
        {
          id: "log-" + Date.now(),
          date: new Date().toISOString().split("T")[0],
          notes: `Initial AI Diagnosis: ${diagnosis.diseaseOrPest}`,
          status: diagnosis.severity,
          diagnosisSummary: diagnosis.condition,
          image: diagnosis.imageUrl,
        },
      ],
    };

    setPlants((prev) => [newPlant, ...prev]);
    setRecentDiagnoses((prev) => [diagnosis, ...prev]);
    setSelectedPlantForDiagnosis(null);
    setActiveTab("my-plants");
  };

  // Attach Diagnosis Result to Existing Saved Plant
  const handleAttachDiagnosisToExistingPlant = (plantId: string, diagnosis: DiagnosisResult) => {
    const newLog: HealthLog = {
      id: "log-" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      notes: `AI Health Diagnosis: ${diagnosis.condition}. ${diagnosis.diseaseOrPest}`,
      status: diagnosis.severity,
      diagnosisSummary: diagnosis.diseaseOrPest,
      image: diagnosis.imageUrl,
    };

    const newScore =
      diagnosis.severity === "Healthy"
        ? 95
        : diagnosis.severity === "Mild"
        ? 82
        : diagnosis.severity === "Moderate"
        ? 68
        : 45;

    setPlants((prev) =>
      prev.map((p) => {
        if (p.id === plantId) {
          return {
            ...p,
            healthStatus: diagnosis.severity,
            healthScore: newScore,
            healthLogs: [newLog, ...(p.healthLogs || [])],
            notes: `${p.notes ? p.notes + "\n\n" : ""}Latest AI Diagnosis (${new Date().toLocaleDateString()}): ${diagnosis.condition} - ${diagnosis.diseaseOrPest}.`,
          };
        }
        return p;
      })
    );

    setRecentDiagnoses((prev) => [diagnosis, ...prev]);
    setSelectedPlantForDiagnosis(null);
    setActiveTab("my-plants");
  };

  // Add Custom Plant manually
  const handleAddPlant = (newPlantData: Omit<Plant, "id" | "addedDate">) => {
    const newPlant: Plant = {
      ...newPlantData,
      id: "plant-" + Date.now(),
      addedDate: new Date().toISOString(),
    };

    setPlants((prev) => [newPlant, ...prev]);
    setActiveTab("my-plants");
  };

  // Update existing plant
  const handleUpdatePlant = (updatedPlant: Plant) => {
    setPlants((prev) =>
      prev.map((p) => (p.id === updatedPlant.id ? updatedPlant : p))
    );
    if (selectedPlant?.id === updatedPlant.id) {
      setSelectedPlant(updatedPlant);
    }
  };

  // Delete plant
  const handleDeletePlant = (plantId: string) => {
    setPlants((prev) => prev.filter((p) => p.id !== plantId));
    setTasks((prev) => prev.filter((t) => t.plantId !== plantId));
    if (selectedPlant?.id === plantId) {
      setSelectedPlant(null);
    }
  };

  // Add Plant from Library
  const handleAddPlantFromLibrary = (
    libPlant: LibraryPlant,
    nickname: string,
    location: string
  ) => {
    const newPlant: Plant = {
      id: "plant-" + Date.now(),
      name: nickname || libPlant.name,
      species: libPlant.scientificName,
      nickname,
      location,
      image: libPlant.image,
      healthStatus: "Healthy",
      healthScore: 98,
      lastWatered: new Date().toISOString(),
      waterIntervalDays: libPlant.difficulty === "Easy" ? 10 : 7,
      lastFertilized: new Date().toISOString(),
      fertilizeIntervalDays: 30,
      addedDate: new Date().toISOString(),
      notes: `Care tips: ${libPlant.careTips.join(" ")}`,
      healthLogs: [
        {
          id: "log-" + Date.now(),
          date: new Date().toISOString().split("T")[0],
          notes: `Added from Plant Library to ${location}.`,
          status: "Healthy",
        },
      ],
    };

    setPlants((prev) => [newPlant, ...prev]);
    setActiveTab("my-plants");
  };

  // Task Complete
  const handleCompleteTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: true } : t))
    );
  };

  // Task Create
  const handleAddTask = (task: Omit<CareTask, "id">) => {
    const newTask: CareTask = {
      id: "task-" + Date.now(),
      ...task,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // Transition to Chat with Context
  const handleAskVetWithContext = (note: string) => {
    setChatContextNote(note);
    setActiveTab("ask-vet");
  };

  // Reset Sample Data
  const handleResetData = () => {
    setPlants(initialMyPlants);
    setTasks(initialCareTasks);
    setRecentDiagnoses(initialSampleDiagnoses);
    localStorage.removeItem("verdant_vet_plants");
    localStorage.removeItem("verdant_vet_tasks");
    localStorage.removeItem("verdant_vet_diagnoses");
  };

  const pendingTaskCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="min-h-screen bg-[#FBFBFA] dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans antialiased transition-colors duration-200 flex flex-col">
      {/* Onboarding Overlay */}
      <OnboardingModal
        isOpen={showOnboarding}
        onComplete={handleCompleteOnboarding}
        language={user.language}
      />

      {/* Top Application Header */}
      <Header
        user={user}
        onToggleDarkMode={handleToggleDarkMode}
        onNavigate={setActiveTab}
        onSelectLanguage={(lang) => handleUpdateUser({ language: lang })}
        activeTab={activeTab}
      />

      {/* Main Screen Router View Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 mb-16">
        {activeTab === "home" && (
          <HomeView
            user={user}
            plants={plants}
            pendingTasks={tasks.filter((t) => !t.completed)}
            recentDiagnoses={recentDiagnoses}
            onNavigate={setActiveTab}
            onSelectPlant={(p) => setSelectedPlant(p)}
            onWaterPlant={handleWaterPlant}
            onCompleteTask={handleCompleteTask}
            onDiagnosePlant={(p) => {
              setSelectedPlantForDiagnosis(p);
              setActiveTab("diagnose");
            }}
          />
        )}

        {activeTab === "diagnose" && (
          <DiagnoseView
            plants={plants}
            initialSelectedPlant={selectedPlantForDiagnosis}
            onSaveToMyPlants={handleSaveDiagnosisToMyPlants}
            onAttachToPlant={handleAttachDiagnosisToExistingPlant}
            onAskVetContext={handleAskVetWithContext}
            language={user.language}
          />
        )}

        {activeTab === "my-plants" && (
          <MyPlantsView
            plants={plants}
            onSelectPlant={(p) => setSelectedPlant(p)}
            selectedPlant={selectedPlant}
            onCloseDetailModal={() => setSelectedPlant(null)}
            onWaterPlant={handleWaterPlant}
            onFertilizePlant={handleFertilizePlant}
            onAddHealthLog={handleAddHealthLog}
            onAskVetContext={handleAskVetWithContext}
            onNavigate={setActiveTab}
            onAddPlant={handleAddPlant}
            onUpdatePlant={handleUpdatePlant}
            onDeletePlant={handleDeletePlant}
            language={user.language}
          />
        )}

        {activeTab === "library" && (
          <LibraryView
            libraryPlants={initialLibraryPlants}
            onAddPlantToCollection={handleAddPlantFromLibrary}
            language={user.language}
          />
        )}

        {activeTab === "calendar" && (
          <CalendarView
            tasks={tasks}
            plants={plants}
            onCompleteTask={handleCompleteTask}
            onAddTask={handleAddTask}
            language={user.language}
          />
        )}

        {activeTab === "ask-vet" && (
          <AskVetView
            initialContextNote={chatContextNote}
            onClearContext={() => setChatContextNote(undefined)}
            language={user.language}
          />
        )}

        {activeTab === "settings" && (
          <SettingsView
            user={user}
            onUpdateUser={handleUpdateUser}
            onResetData={handleResetData}
            onShowOnboarding={() => setShowOnboarding(true)}
          />
        )}
      </main>

      {/* Global Plant Detail & Actions Modal */}
      <PlantDetailModal
        plant={selectedPlant}
        onClose={() => setSelectedPlant(null)}
        onWater={handleWaterPlant}
        onFertilize={handleFertilizePlant}
        onAddHealthLog={handleAddHealthLog}
        onAskVetContext={handleAskVetWithContext}
        onRediagnose={(p) => {
          setSelectedPlantForDiagnosis(p || selectedPlant);
          setSelectedPlant(null);
          setActiveTab("diagnose");
        }}
        onUpdatePlant={handleUpdatePlant}
        onDeletePlant={handleDeletePlant}
        language={user.language}
      />

      {/* Fixed Mobile Bottom Bar */}
      <BottomNav
        activeTab={activeTab}
        onNavigate={setActiveTab}
        pendingTaskCount={pendingTaskCount}
        language={user.language}
      />
    </div>
  );
}
