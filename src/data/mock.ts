export const mockUser = {
  id: "u_001",
  name: "Eco Warrior",
  avatar: "EW",
  level: 7,
  xp: 3420,
  xpToNext: 5000,
  streak: 12,
  totalCO2Saved: 156.8,
  totalTrees: 23,
  totalChallenges: 45,
  badges: 12,
  rank: 4,
  joinedAt: "2025-01-15",
};

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: "energy" | "waste" | "transport" | "water" | "food" | "community";
  difficulty: 1 | 2 | 3;
  co2Impact: number;
  xpReward: number;
  pointsReward: number;
  icon: string;
  duration: string;
  steps: string[];
  completed: boolean;
  badge?: { name: string; icon: string; color: string };
}

export const challenges: Challenge[] = [
  {
    id: "ch_001", title: "Zero Waste Day", description: "Go an entire day without producing any landfill waste. Use reusable containers, bags, and bottles.",
    category: "waste", difficulty: 2, co2Impact: 2.5, xpReward: 150, pointsReward: 50,
    icon: "♻️", duration: "1 day", completed: false,
    steps: ["Carry a reusable water bottle", "Use cloth bags for shopping", "Pack lunch in reusable containers", "Compost food scraps", "Document your zero-waste day"],
    badge: { name: "Zero Hero", icon: "♻️", color: "#2E7D32" },
  },
  {
    id: "ch_002", title: "Bike to Work Week", description: "Commute by bicycle for 5 consecutive days. Track your distance and CO₂ saved.",
    category: "transport", difficulty: 3, co2Impact: 12.0, xpReward: 300, pointsReward: 120,
    icon: "🚲", duration: "5 days", completed: false,
    steps: ["Plan your cycling route", "Check bike condition", "Wear safety gear", "Track daily distance", "Share your weekly stats"],
    badge: { name: "Pedal Power", icon: "🚲", color: "#0288D1" },
  },
  {
    id: "ch_003", title: "Plant 5 Trees", description: "Plant 5 trees in your community or contribute to a reforestation project.",
    category: "community", difficulty: 2, co2Impact: 20.0, xpReward: 250, pointsReward: 100,
    icon: "🌳", duration: "1 week", completed: false,
    steps: ["Choose native tree species", "Find a planting location", "Dig proper holes", "Plant and water trees", "Set up care schedule"],
    badge: { name: "Tree Hugger", icon: "🌳", color: "#33691E" },
  },
  {
    id: "ch_004", title: "Energy Audit", description: "Conduct a home energy audit. Identify and fix energy waste points.",
    category: "energy", difficulty: 1, co2Impact: 5.0, xpReward: 100, pointsReward: 40,
    icon: "⚡", duration: "3 days", completed: true,
    steps: ["Check all lightbulbs", "Inspect insulation", "Monitor appliance usage", "Seal air leaks", "Switch to LED where needed"],
    badge: { name: "Energy Saver", icon: "⚡", color: "#F9A825" },
  },
  {
    id: "ch_005", title: "Meatless Week", description: "Eat plant-based meals for 7 days straight. Track your carbon footprint reduction.",
    category: "food", difficulty: 2, co2Impact: 8.5, xpReward: 200, pointsReward: 80,
    icon: "🥗", duration: "7 days", completed: false,
    steps: ["Plan plant-based meals", "Shop for ingredients", "Try 3 new recipes", "Track daily meals", "Calculate CO₂ savings"],
    badge: { name: "Green Chef", icon: "🥗", color: "#558B2F" },
  },
  {
    id: "ch_006", title: "Water Conservation", description: "Reduce water usage by 30% for a week. Fix leaks, shorter showers, efficient irrigation.",
    category: "water", difficulty: 1, co2Impact: 3.5, xpReward: 120, pointsReward: 45,
    icon: "💧", duration: "7 days", completed: false,
    steps: ["Fix any leaky faucets", "Time your showers", "Use efficient irrigation", "Collect rainwater", "Track daily usage"],
    badge: { name: "Water Wise", icon: "💧", color: "#0288D1" },
  },
  {
    id: "ch_007", title: "Beach Cleanup", description: "Organize or join a beach/river cleanup. Collect and properly dispose of waste.",
    category: "community", difficulty: 2, co2Impact: 4.0, xpReward: 200, pointsReward: 75,
    icon: "🏖️", duration: "1 day", completed: true,
    steps: ["Find a cleanup event", "Bring gloves and bags", "Collect waste for 2 hours", "Sort recyclables", "Log your impact"],
    badge: { name: "Ocean Hero", icon: "🏖️", color: "#0277BD" },
  },
  {
    id: "ch_008", title: "Solar Challenge", description: "Use only solar-powered devices for a day. No grid electricity.",
    category: "energy", difficulty: 3, co2Impact: 6.0, xpReward: 250, pointsReward: 100,
    icon: "☀️", duration: "1 day", completed: false,
    steps: ["Charge devices with solar", "Use solar lights", "Cook with solar oven", "Monitor energy usage", "Share your experience"],
    badge: { name: "Solar Pioneer", icon: "☀️", color: "#FF8F00" },
  },
];

export interface CommunityAction {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
  action: string;
  category: string;
  co2Saved: number;
  timestamp: string;
  likes: number;
}

export const communityActions: CommunityAction[] = [
  { id: "ca_001", userId: "u_002", userName: "GreenLeaf", avatar: "GL", action: "Planted 10 mangrove trees at Pantai Indah", category: "community", co2Saved: 40, timestamp: "2025-05-19T14:30:00Z", likes: 23 },
  { id: "ca_002", userId: "u_003", userName: "EcoRider", avatar: "ER", action: "Cycled 50km this week instead of driving", category: "transport", co2Saved: 12.5, timestamp: "2025-05-19T10:15:00Z", likes: 18 },
  { id: "ca_003", userId: "u_004", userName: "ZeroWaster", avatar: "ZW", action: "Completed 30-day zero waste challenge", category: "waste", co2Saved: 15, timestamp: "2025-05-18T16:45:00Z", likes: 45 },
  { id: "ca_004", userId: "u_005", userName: "SolarSara", avatar: "SS", action: "Installed rooftop solar panels — 3kW system", category: "energy", co2Saved: 120, timestamp: "2025-05-18T09:00:00Z", likes: 67 },
  { id: "ca_005", userId: "u_006", userName: "WaterWise", avatar: "WW", action: "Fixed all leaks — saving 50L water daily", category: "water", co2Saved: 8, timestamp: "2025-05-17T12:30:00Z", likes: 12 },
  { id: "ca_006", userId: "u_007", userName: "VeggieKing", avatar: "VK", action: "30 days of plant-based meals completed", category: "food", co2Saved: 22, timestamp: "2025-05-17T08:00:00Z", likes: 31 },
];

export interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  co2Saved: number;
  challenges: number;
  streak: number;
  badge: string;
}

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "SolarSara", avatar: "SS", co2Saved: 342.5, challenges: 67, streak: 45, badge: "🏆" },
  { rank: 2, name: "GreenLeaf", avatar: "GL", co2Saved: 289.2, challenges: 54, streak: 32, badge: "🥈" },
  { rank: 3, name: "ZeroWaster", avatar: "ZW", co2Saved: 245.8, challenges: 48, streak: 28, badge: "🥉" },
  { rank: 4, name: "Eco Warrior", avatar: "EW", co2Saved: 156.8, challenges: 45, streak: 12, badge: "🌿" },
  { rank: 5, name: "EcoRider", avatar: "ER", co2Saved: 134.5, challenges: 38, streak: 15, badge: "🌿" },
  { rank: 6, name: "VeggieKing", avatar: "VK", co2Saved: 112.3, challenges: 32, streak: 21, badge: "🌿" },
  { rank: 7, name: "WaterWise", avatar: "WW", co2Saved: 98.7, challenges: 28, streak: 9, badge: "🌿" },
  { rank: 8, name: "TreeHugger", avatar: "TH", co2Saved: 87.4, challenges: 24, streak: 7, badge: "🌿" },
];

export interface Badge {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  earnedAt: string | null;
  rarity: "common" | "rare" | "epic" | "legendary";
}

export const badges: Badge[] = [
  { id: "b_001", name: "First Step", icon: "🌱", color: "#2E7D32", description: "Complete your first eco-challenge", earnedAt: "2025-01-15", rarity: "common" },
  { id: "b_002", name: "Energy Saver", icon: "⚡", color: "#F9A825", description: "Complete the Energy Audit challenge", earnedAt: "2025-01-20", rarity: "common" },
  { id: "b_003", name: "Ocean Hero", icon: "🏖️", color: "#0277BD", description: "Join a beach cleanup event", earnedAt: "2025-02-10", rarity: "rare" },
  { id: "b_004", name: "7-Day Streak", icon: "🔥", color: "#E65100", description: "Maintain a 7-day challenge streak", earnedAt: "2025-02-28", rarity: "rare" },
  { id: "b_005", name: "Carbon Cutter", icon: "✂️", color: "#1B5E20", description: "Save 100kg of CO₂ total", earnedAt: "2025-03-15", rarity: "epic" },
  { id: "b_006", name: "Community Leader", icon: "👥", color: "#4A148C", description: "Inspire 10 others to join challenges", earnedAt: null, rarity: "epic" },
  { id: "b_007", name: "Eco Legend", icon: "🌍", color: "#1A237E", description: "Complete 100 challenges", earnedAt: null, rarity: "legendary" },
  { id: "b_008", name: "Tree Hugger", icon: "🌳", color: "#33691E", description: "Plant 50 trees", earnedAt: "2025-04-22", rarity: "rare" },
];

export interface Reward {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
  category: "voucher" | "donation" | "merch" | "experience";
  icon: string;
  partner: string;
  available: boolean;
}

export const rewards: Reward[] = [
  { id: "r_001", title: "Rp 50K E-Wallet Voucher", description: "GoPay/OVO/Dana credit", pointsCost: 500, category: "voucher", icon: "💳", partner: "EcoFinance", available: true },
  { id: "r_002", title: "Plant 10 Trees", description: "We plant 10 trees in your name", pointsCost: 300, category: "donation", icon: "🌳", partner: "Reforest Indonesia", available: true },
  { id: "r_003", title: "Eco Tote Bag", description: "Organic cotton tote bag", pointsCost: 200, category: "merch", icon: "👜", partner: "GreenMerch", available: true },
  { id: "r_004", title: "Clean Ocean Donation", description: "Fund ocean cleanup 10kg plastic", pointsCost: 250, category: "donation", icon: "🌊", partner: "OceanCleanup ID", available: true },
  { id: "r_005", title: "Rp 100K Restaurant Voucher", description: "Plant-based restaurant credit", pointsCost: 800, category: "voucher", icon: "🍽️", partner: "GreenBite", available: true },
  { id: "r_006", title: "National Park Pass", description: "Free entry to 5 national parks", pointsCost: 1000, category: "experience", icon: "🏕️", partner: "KLHK", available: false },
];

export const carbonData = [
  { month: "Jan", saved: 12.5, target: 15 },
  { month: "Feb", saved: 18.2, target: 15 },
  { month: "Mar", saved: 22.8, target: 20 },
  { month: "Apr", saved: 28.5, target: 20 },
  { month: "May", saved: 34.2, target: 25 },
];

export const dailyTips = [
  "Turn off lights when leaving a room — saves 0.1kg CO₂/day",
  "Use a reusable coffee cup — saves 0.5kg CO₂/cup",
  "Air-dry clothes instead of using a dryer",
  "Take shorter showers — every minute saves 2L water",
  "Buy local produce to reduce transport emissions",
  "Use public transport — saves 2.5kg CO₂ per trip",
  "Compost food scraps — reduces methane emissions",
  "Unplug chargers when not in use",
];
