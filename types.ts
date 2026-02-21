
export type DailyLog = {
  id: string;
  date: string;
  sleepHours: number;
  studyHours: number;
  workHours: number;
  entertainmentHours: number;
  energyLevel: number;
  stressLevel: number;
  notes?: string;
};

export type AIAnalysis = {
  userId: string;
  burnoutScore: number;
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  suggestionText: string;
  analyzedAt: string;
};

export type User = {
  id: string;
  email: string;
  name: string;
};

export type AuthResponse = {
  access_token: string;
  user: User;
};

export type TrendData = {
  date: string;
  sleep: number;
  stress: number;
};
