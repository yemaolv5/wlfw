export type Role = 'elder' | 'child' | 'community';

export interface CheckInDay {
  dayStr: string; // YYYY-MM-DD
  dayNum: number; // 1-31
  isCheckedIn: boolean;
  isToday: boolean;
}

export interface Activity {
  id: string;
  title: string;
  time: string;
  location: string;
  category: 'social' | 'health' | 'learning' | 'help';
  desc: string;
  joinedCount: number;
  isRegistered: boolean;
  tags: string[];
}

export interface TeacherLesson {
  id: string;
  title: string;
  videoCount: string;
  difficulty: '★☆☆' | '★★☆' | '★★★';
  icon: string;
  desc: string;
  steps: string[];
}

export interface NeighborHelp {
  id: string;
  title: string;
  elderName: string;
  building: string;
  type: 'buy' | 'clean' | 'companion' | 'device';
  desc: string;
  time: string;
  status: 'pending' | 'accepted' | 'completed';
  volunteerName?: string;
}

export interface RedemptionRecord {
  id: string;
  elderName: string;
  eggCount: number;
  redeemedAt: string;
  status: 'pending' | 'released';
}
