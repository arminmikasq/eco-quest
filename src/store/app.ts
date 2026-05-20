import { create } from "zustand";
import { mockUser, challenges, communityActions, leaderboard, badges, rewards, carbonData, dailyTips } from "@/data/mock";

interface HistoryEvent {
  id: string;
  type: "challenge" | "carbon" | "community" | "badge" | "reward";
  title: string;
  description: string;
  timestamp: string;
  co2Saved?: number;
}

interface AppState {
  user: typeof mockUser;
  challenges: typeof challenges;
  communityActions: typeof communityActions;
  leaderboard: typeof leaderboard;
  badges: typeof badges;
  rewards: typeof rewards;
  carbonData: typeof carbonData;
  dailyTips: typeof dailyTips;
  points: number;
  history: HistoryEvent[];
  activeChallenge: string | null;
  selectedCategory: string;
  setUser: (u: typeof mockUser) => void;
  completeChallenge: (id: string) => void;
  setActiveChallenge: (id: string | null) => void;
  setSelectedCategory: (cat: string) => void;
  redeemReward: (id: string) => void;
  addHistoryEvent: (e: HistoryEvent) => void;
  toggleLike: (actionId: string) => void;
}

export const useStore = create<AppState>((set, get) => ({
  user: mockUser,
  challenges,
  communityActions,
  leaderboard,
  badges,
  rewards,
  carbonData,
  dailyTips,
  points: 680,
  history: [
    { id: "h_001", type: "challenge", title: "Energy Audit Completed", description: "Home energy audit — switched to LED, sealed leaks", timestamp: "2025-05-15T10:00:00Z", co2Saved: 5.0 },
    { id: "h_002", type: "badge", title: "Badge Earned: Carbon Cutter", description: "Saved 100kg of CO₂ total", timestamp: "2025-05-10T14:30:00Z" },
    { id: "h_003", type: "challenge", title: "Beach Cleanup Joined", description: "Collected 15kg of waste at Pantai Indah", timestamp: "2025-05-08T09:00:00Z", co2Saved: 4.0 },
    { id: "h_004", type: "carbon", title: "Monthly Target Reached", description: "Saved 34.2kg CO₂ in May — exceeded 25kg target", timestamp: "2025-05-01T00:00:00Z", co2Saved: 34.2 },
  ],
  activeChallenge: null,
  selectedCategory: "all",

  setUser: (u) => set({ user: u }),

  completeChallenge: (id) => {
    const state = get();
    const ch = state.challenges.find((c) => c.id === id);
    if (!ch || ch.completed) return;
    set({
      challenges: state.challenges.map((c) => c.id === id ? { ...c, completed: true } : c),
      points: state.points + ch.pointsReward,
      user: {
        ...state.user,
        xp: state.user.xp + ch.xpReward,
        totalCO2Saved: state.user.totalCO2Saved + ch.co2Impact,
        totalChallenges: state.user.totalChallenges + 1,
      },
      history: [
        { id: `h_${Date.now()}`, type: "challenge", title: `${ch.title} Completed`, description: ch.description, timestamp: new Date().toISOString(), co2Saved: ch.co2Impact },
        ...state.history,
      ],
    });
  },

  setActiveChallenge: (id) => set({ activeChallenge: id }),
  setSelectedCategory: (cat) => set({ selectedCategory: cat }),

  redeemReward: (id) => {
    const state = get();
    const r = state.rewards.find((rw) => rw.id === id);
    if (!r || r.pointsCost > state.points) return;
    set({
      points: state.points - r.pointsCost,
      history: [
        { id: `h_${Date.now()}`, type: "reward", title: `Redeemed: ${r.title}`, description: `Spent ${r.pointsCost} points`, timestamp: new Date().toISOString() },
        ...state.history,
      ],
    });
  },

  addHistoryEvent: (e) => set((s) => ({ history: [e, ...s.history] })),

  toggleLike: (actionId) => set((s) => ({
    communityActions: s.communityActions.map((a) =>
      a.id === actionId ? { ...a, likes: a.likes + 1 } : a
    ),
  })),
}));
