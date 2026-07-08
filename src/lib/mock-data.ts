import type { LeaderboardEntry, Match, Team } from "./types";


const roles = ["Batter", "Bowler", "All-rounder", "Wicket-keeper"] as const;
function makePlayers(prefix: string, captain: string): Team["players"] {
  const names = [
    captain,
    `${prefix} Sharma`,
    `${prefix} Rana`,
    `${prefix} Thapa`,
    `${prefix} Karki`,
    `${prefix} Bhandari`,
    `${prefix} Lama`,
    `${prefix} Gurung`,
    `${prefix} Magar`,
    `${prefix} Shrestha`,
    `${prefix} Adhikari`,
  ];
  return names.map((name, i) => ({
    id: `${prefix.toLowerCase()}-p${i}`,
    name,
    role: roles[i % roles.length],
    isCaptain: i === 0,
    isOverseas: i === 5 || i === 8,
  }));
}

export const TEAMS: Team[] = [
  {
    id: "kt",
    name: "Kathmandu Gorkhas",
    shortName: "KTM",
    city: "Kathmandu",
    color: "#DC2626",
    captain: "Rohit Paudel",
    coach: "Monty Desai",
    founded: 2024,
    description:
      "The capital's premier franchise, known for aggressive batting and a fanatical home crowd at TU Cricket Ground.",
    players: makePlayers("Kathmandu", "Rohit Paudel"),
  },
  {
    id: "pk",
    name: "Pokhara Avengers",
    shortName: "PKR",
    city: "Pokhara",
    color: "#2563EB",
    captain: "Kushal Bhurtel",
    coach: "Pubudu Dassanayake",
    founded: 2024,
    description:
      "The lakeside side thrives on explosive top-order batting and a spin-heavy attack tailored to slow tracks.",
    players: makePlayers("Pokhara", "Kushal Bhurtel"),
  },
  {
    id: "lb",
    name: "Lumbini Lions",
    shortName: "LMB",
    city: "Lumbini",
    color: "#F59E0B",
    captain: "Sandeep Lamichhane",
    coach: "Jagat Tamata",
    founded: 2024,
    description:
      "Anchored by world-class spin, Lumbini punches above its weight through fielding intensity and death bowling.",
    players: makePlayers("Lumbini", "Sandeep Lamichhane"),
  },
  {
    id: "bj",
    name: "Biratnagar Kings",
    shortName: "BRT",
    city: "Biratnagar",
    color: "#10B981",
    captain: "Dipendra Singh Airee",
    coach: "Rahul Sanghvi",
    founded: 2024,
    description:
      "All-round balance and a fearless middle order make Biratnagar a dark-horse title contender every season.",
    players: makePlayers("Biratnagar", "Dipendra Singh Airee"),
  },
  {
    id: "jp",
    name: "Janakpur Bolts",
    shortName: "JNK",
    city: "Janakpur",
    color: "#7C3AED",
    captain: "Aasif Sheikh",
    coach: "Dav Whatmore",
    founded: 2024,
    description:
      "Defending champions with a deep pace attack and a wicket-keeper captain who leads from the front.",
    players: makePlayers("Janakpur", "Aasif Sheikh"),
  },
  {
    id: "cn",
    name: "Chitwan Tigers",
    shortName: "CTN",
    city: "Chitwan",
    color: "#EA580C",
    captain: "Karan KC",
    coach: "Monty Desai",
    founded: 2024,
    description:
      "Chitwan's pace-first approach and hard-hitting finishers keep them competitive in every fixture.",
    players: makePlayers("Chitwan", "Karan KC"),
  },
];

// Build match schedule relative to "now" so demo always has upcoming, live, completed.
const now = Date.now();
const H = 60 * 60 * 1000;
const D = 24 * H;

function iso(offsetMs: number) {
  return new Date(now + offsetMs).toISOString();
}

export const MATCHES: Match[] = [
  // Completed
  {
    id: "m1", matchNumber: 1, team1Id: "kt", team2Id: "pk", venue: "TU Cricket Ground, Kathmandu",
    startTime: iso(-6 * D), status: "completed", stage: "League",
    result: { winnerTeamId: "kt", tossWinnerTeamId: "pk", totalScore: 342, team1Fours: 18, team2Fours: 14, team1Sixes: 9, team2Sixes: 6, summary: "Kathmandu Gorkhas won by 12 runs" },
  },
  {
    id: "m2", matchNumber: 2, team1Id: "lb", team2Id: "bj", venue: "Mulpani Cricket Ground",
    startTime: iso(-5 * D), status: "completed", stage: "League",
    result: { winnerTeamId: "bj", tossWinnerTeamId: "lb", totalScore: 298, team1Fours: 12, team2Fours: 16, team1Sixes: 4, team2Sixes: 8, summary: "Biratnagar Kings won by 6 wickets" },
  },
  {
    id: "m3", matchNumber: 3, team1Id: "jp", team2Id: "cn", venue: "Fapla Cricket Ground",
    startTime: iso(-3 * D), status: "completed", stage: "League",
    result: { winnerTeamId: "jp", tossWinnerTeamId: "jp", totalScore: 355, team1Fours: 20, team2Fours: 13, team1Sixes: 11, team2Sixes: 7, summary: "Janakpur Bolts won by 24 runs" },
  },
  {
    id: "m4", matchNumber: 4, team1Id: "pk", team2Id: "lb", venue: "Pokhara Rangasala",
    startTime: iso(-1 * D), status: "completed", stage: "League",
    result: { winnerTeamId: "pk", tossWinnerTeamId: "lb", totalScore: 310, team1Fours: 15, team2Fours: 12, team1Sixes: 7, team2Sixes: 5, summary: "Pokhara Avengers won by 8 wickets" },
  },
  // Live
  {
    id: "m5", matchNumber: 5, team1Id: "kt", team2Id: "cn", venue: "TU Cricket Ground, Kathmandu",
    startTime: iso(-2 * H), status: "live", stage: "League",
  },
  // Upcoming - first is imminent for countdown
  {
    id: "m6", matchNumber: 6, team1Id: "bj", team2Id: "jp", venue: "Fapla Cricket Ground",
    startTime: iso(6 * H), status: "upcoming", stage: "League",
  },
  {
    id: "m7", matchNumber: 7, team1Id: "lb", team2Id: "kt", venue: "Mulpani Cricket Ground",
    startTime: iso(1 * D + 4 * H), status: "upcoming", stage: "League",
  },
  {
    id: "m8", matchNumber: 8, team1Id: "pk", team2Id: "jp", venue: "Pokhara Rangasala",
    startTime: iso(2 * D + 2 * H), status: "upcoming", stage: "League",
  },
  {
    id: "m9", matchNumber: 9, team1Id: "cn", team2Id: "bj", venue: "Fapla Cricket Ground",
    startTime: iso(3 * D + 5 * H), status: "upcoming", stage: "League",
  },
  {
    id: "m10", matchNumber: 10, team1Id: "kt", team2Id: "jp", venue: "TU Cricket Ground, Kathmandu",
    startTime: iso(5 * D + 3 * H), status: "upcoming", stage: "League",
  },
];

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, userId: "u1", name: "Sujan Rai",        points: 1420, correctPredictions: 28, streak: 7, badges: ["🔥 On Fire", "🎯 Sharpshooter", "👑 Season Leader"] },
  { rank: 2, userId: "u2", name: "Priya Shrestha",   points: 1385, correctPredictions: 27, streak: 5, badges: ["🎯 Sharpshooter", "💎 Consistent"] },
  { rank: 3, userId: "u3", name: "Bikash Tamang",    points: 1310, correctPredictions: 25, streak: 4, badges: ["🎯 Sharpshooter"] },
  { rank: 4, userId: "u4", name: "Anita Karki",      points: 1204, correctPredictions: 23, streak: 3, badges: ["💎 Consistent"] },
  { rank: 5, userId: "u5", name: "Rajan Adhikari",   points: 1180, correctPredictions: 22, streak: 2, badges: [] },
  { rank: 6, userId: "u6", name: "Nisha Gurung",     points: 1095, correctPredictions: 21, streak: 3, badges: ["🌱 Rising"] },
  { rank: 7, userId: "u7", name: "Ashish Thapa",     points: 990,  correctPredictions: 19, streak: 1, badges: [] },
  { rank: 8, userId: "u8", name: "Mina Lama",        points: 920,  correctPredictions: 18, streak: 2, badges: [] },
  { rank: 9, userId: "u9", name: "Deepak Bhandari",  points: 880,  correctPredictions: 17, streak: 0, badges: [] },
  { rank:10, userId: "u10",name: "Sabina Magar",     points: 845,  correctPredictions: 16, streak: 1, badges: ["🌱 Rising"] },
];

export function getTeam(id: string) {
  return TEAMS.find(t => t.id === id);
}
export function getMatch(id: string) {
  return MATCHES.find(m => m.id === id);
}
