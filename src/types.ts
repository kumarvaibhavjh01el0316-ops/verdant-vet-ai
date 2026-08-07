export type SeverityLevel =
  | "Healthy"
  | "Mild"
  | "Moderate"
  | "Critical"
  | "Needs Water"
  | "Attention"
  | "In Care";

export interface HealthLog {
  id: string;
  date: string;
  image?: string;
  notes: string;
  status: SeverityLevel;
  diagnosisSummary?: string;
}

export interface Plant {
  id: string;
  name: string;
  species: string;
  nickname?: string;
  location: string; // e.g. "Living Room East Window"
  image: string;
  healthStatus: SeverityLevel;
  healthScore: number; // 0-100
  lastWatered: string; // ISO date string
  waterIntervalDays: number;
  lastFertilized: string;
  fertilizeIntervalDays: number;
  addedDate: string;
  notes?: string;
  healthLogs: HealthLog[];
}

export interface DiagnosisResult {
  id?: string;
  plantName: string;
  condition: string;
  diseaseOrPest: string;
  severity: SeverityLevel;
  confidence: number;
  symptoms: string[];
  causes: string[];
  treatmentSteps: string[];
  preventionAdvice: string;
  wateringAdjustment: string;
  date?: string;
  imageUrl?: string;
}

export interface LibraryPlant {
  id: string;
  name: string;
  scientificName: string;
  category: "Indoor" | "Tropical" | "Low Light" | "Succulent" | "Easy Care";
  image: string;
  difficulty: "Easy" | "Moderate" | "Expert";
  light: string;
  water: string;
  humidity: string;
  temperature: string;
  toxicity: string;
  description: string;
  careTips: string[];
}

export interface CareTask {
  id: string;
  plantId: string;
  plantName: string;
  plantImage: string;
  taskType: "water" | "fertilize" | "prune" | "repot" | "mist";
  dueDate: string; // ISO format or YYYY-MM-DD
  completed: boolean;
  completedDate?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  imageUrl?: string;
}

export type LanguageCode = "en" | "es" | "fr" | "de" | "ja" | "hi" | "pt";

export interface UserProfile {
  name: string;
  avatar: string;
  gardenLevel: "Beginner" | "Plant Parent" | "Master Botanist";
  darkMode: boolean;
  notifications: boolean;
  units: "Imperial" | "Metric";
  language: LanguageCode;
}
