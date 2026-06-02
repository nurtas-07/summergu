export type HabitColor = "purple" | "mint" | "pink" | "cyan" | "amber";

export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: HabitColor;
  archived: boolean;
  order: number;
}

export interface CellData {
  completed: boolean;
  note?: string;
}

export type Completions = Record<string, Record<string, CellData>>;

export interface TrackerState {
  habits: Habit[];
  completions: Completions;
  currentMonth: number;
  currentYear: number;
}

export interface MonthKey {
  year: number;
  month: number;
}
