export type MatchStatus = "upcoming" | "live" | "completed";

export interface Team {
  id: string;
  name: string;
  shortName: string;
  city: string;
  color: string; // hex for team badge accent
  captain: string;
  coach: string;
  founded: number;
  description: string;
  players: Player[];
}

export interface Player {
  id: string;
  name: string;
  role: "Batter" | "Bowler" | "All-rounder" | "Wicket-keeper";
  isCaptain?: boolean;
  isOverseas?: boolean;
}

export interface MatchResult {
  winnerTeamId: string;
  tossWinnerTeamId: string;
  totalScore: number; // combined runs both innings
  team1Fours: number;
  team2Fours: number;
  team1Sixes: number;
  team2Sixes: number;
  summary: string;
}

export interface Match {
  id: string;
  matchNumber: number;
  team1Id: string;
  team2Id: string;
  venue: string;
  /** ISO string in UTC; render in Asia/Kathmandu */
  startTime: string;
  status: MatchStatus;
  stage: "League" | "Qualifier" | "Eliminator" | "Final";
  result?: MatchResult;
}

export interface Prediction {
  matchId: string;
  winnerTeamId: string;
  tossWinnerTeamId: string;
  totalScore: number;
  team1Fours: number;
  team2Fours: number;
  team1Sixes: number;
  team2Sixes: number;
  updatedAt: string;
  pointsEarned?: number;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  points: number;
  correctPredictions: number;
  streak: number;
  badges: string[];
}

export interface AuthUser {
  id: string;
  name: string;
  phone: string; // +977XXXXXXXXXX
}
