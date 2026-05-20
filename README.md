# 🌿 EcoQuest — Gamified Environmental Action Platform

> **Every action counts for our planet.**

A gamified sustainability platform where users complete eco-challenges, track their carbon footprint, earn NFT eco-badges, compete on community leaderboards, and redeem green rewards. Built for the Xiaomi ecosystem hackathon.

## 🚀 Live Demo

| | |
|---|---|
| **App** | https://eco-quest-app-mocha.vercel.app |
| **Repo** | https://github.com/arminmikasq/eco-quest |
| **Network** | Mock mode (no real blockchain) |

## 🎮 Try It

1. Visit the live demo
2. Read the **Landing Page** — eco mission, features, impact stats
3. Click **"Start Your Eco Journey"** → onboarding/auth flow
4. Explore the **Dashboard** — XP, level, streak, CO₂ saved
5. Open **Eco Challenges** — browse by category (energy, waste, transport, water, food, community)
6. Tap a challenge → view steps → **Mark as Completed** → earn XP + points
7. Check **Community Feed** — see others' eco-actions, like posts
8. View **Leaderboard** — top 3 podium + rankings
9. Visit **Green Rewards** — redeem points for vouchers, tree donations, merch
10. Open **My Eco Wallet** — NFT badge gallery + action history
11. Check **Carbon Tracker** — monthly CO₂ savings vs targets

## 🏗️ Architecture

```
src/
├── app/
│   ├── page.tsx                 Landing — hero, features, trust section
│   ├── auth/                    Connect wallet / social login (mock)
│   ├── dashboard/               XP, level, streak, stats, daily tips
│   ├── challenges/              Eco-challenge browser (category filters)
│   ├── challenges/[id]/         Challenge detail + steps + completion
│   ├── carbon/                  Carbon footprint tracker + monthly chart
│   ├── community/               Social feed of eco-actions
│   ├── leaderboard/             Weekly rankings + podium
│   ├── rewards/                 Green rewards marketplace
│   └── wallet/                  NFT badges + action history
├── components/
│   └── NavBar.tsx               Bottom navigation
├── data/
│   └── mock.ts                  All demo data (challenges, badges, rewards)
└── store/
    └── app.ts                   Zustand global state
```

## 🧪 Demo Flow (11 Steps)

| Step | Page | What Happens |
|------|------|--------------|
| 1 | Landing | Hero, 6 features, trust section, CTA |
| 2 | Auth | Wallet connect / email / social login mock |
| 3 | Dashboard | XP bar, level, streak, CO₂ stats, daily tip |
| 4 | Challenges | Browse eco-quests by category |
| 5 | Challenge Detail | Steps checklist, rewards, badge preview |
| 6 | Complete | Mark challenge done → XP + points + CO₂ |
| 7 | Community | Social feed, like others' eco-actions |
| 8 | Leaderboard | Top 3 podium + full rankings |
| 9 | Rewards | Redeem points for vouchers, donations, merch |
| 10 | Wallet | NFT badge gallery + history timeline |
| 11 | Carbon Tracker | Monthly CO₂ chart + tips |

## 🏗️ Infrastructure

### Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 14 (App Router) | SSR, routing, API routes |
| **Language** | TypeScript | Type safety, DX |
| **Styling** | Tailwind CSS | Utility-first CSS |
| **Animation** | Framer Motion | Page transitions, micro-interactions |
| **State** | Zustand | Lightweight global state |
| **Icons** | Lucide React | Icon library |
| **QR** | qrcode.react | QR code generation |

### Design System

| Token | Value | Usage |
|-------|-------|-------|
| `eco-green` | `#2E7D32` | Primary actions, success, nature |
| `earth-brown` | `#795548` | Secondary, grounded elements |
| `sky-blue` | `#0288D1` | Info, transport, water |
| `sun-yellow` | `#F9A825` | Energy, warnings, highlights |
| `danger-red` | `#C62828` | Destructive actions |
| `surface` | `#F5F7F5` | Page background |

### Component Architecture

```
Components
├── NavBar              Bottom nav with active state
├── GlassCard           Glassmorphism card variant
├── ProgressBar         XP / carbon progress
├── BadgeChip           Category/status badge
├── ChallengeCard       Challenge preview card
├── PodiumRank          Leaderboard top 3
├── RewardCard          Redeemable reward item
└── TimelineEvent       History event row
```

### Data Models

```
User           → id, name, avatar, level, xp, streak, co2Saved, badges
Challenge      → id, title, category, difficulty, co2Impact, xpReward, steps, badge
CommunityAction → id, user, action, category, co2Saved, timestamp, likes
LeaderboardEntry → rank, name, co2Saved, challenges, streak
Badge          → id, name, icon, rarity, earnedAt
Reward         → id, title, pointsCost, category, partner, available
```

### Page Structure

| Route | Type | Description |
|-------|------|-------------|
| `/` | Static | Landing page |
| `/auth` | Static | Authentication mock |
| `/dashboard` | Client | User stats + quick actions |
| `/challenges` | Client | Challenge browser |
| `/challenges/[id]` | Dynamic | Challenge detail |
| `/carbon` | Client | Carbon footprint tracker |
| `/community` | Client | Social eco-feed |
| `/leaderboard` | Client | Rankings + podium |
| `/rewards` | Client | Rewards marketplace |
| `/wallet` | Client | NFT badges + history |

### Deployment

| Platform | Service | URL |
|----------|---------|-----|
| **Vercel** | Hosting | eco-quest-app-mocha.vercel.app |
| **GitHub** | Source | arminmikasq/eco-quest |
| **Next.js** | Framework | v14 App Router |

### Future Integrations

| Integration | Purpose |
|-------------|---------|
| **Polygon/PoS** | NFT badges on-chain (eco-achievements) |
| **IPFS/Arweave** | Decentralized badge metadata |
| **Chainlink VRF** | Random challenge rewards |
| **Supabase** | User auth + database |
| **Firebase** | Push notifications |
| **OpenWeather API** | Real-time environmental data |
| **Google Maps** | Real challenge locations |
| **Carbon API** | Real carbon footprint calculation |
| **WhatsApp/Twilio** | Community alerts |
| **Capacitor** | Native mobile wrapper |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

## 🔒 Impact Vision

EcoQuest turns environmental action into a game. By gamifying sustainability — with challenges, XP, streaks, badges, leaderboards, and rewards — we make eco-conscious behavior addictive and social. Every challenge completed is real CO₂ saved, real waste reduced, real trees planted. The platform bridges individual action and community impact, creating a network effect for environmental change.
