export type MoodType = 'sedih' | 'biasa' | 'senang' | 'excited';

export interface MoodLog {
  id: string;
  date: string; // YYYY-MM-DD
  mood: MoodType;
  note?: string;
  timestamp: string; // ISO String
}

export interface DailyRitual {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  type: 'breath' | 'water' | 'journal';
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string; // e.g. "09:41 AM"
}

export interface RecommendationItem {
  id: string;
  title: string;
  description: string;
  category: string;
  tag: string; // "ARTIKEL" | "LATIHAN" | "TIPS"
  duration: string;
  content: string;
  imageAlt?: string;
  imageUrl?: string;
}
