"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Leaf,
  Flame,
  TreePine,
  Target,
  Award,
  ChevronRight,
  Lightbulb,
  Zap,
} from "lucide-react";
import NavBar from "@/components/NavBar";
import { useStore } from "@/store/app";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: "easeOut" as const },
  }),
} as const;

export default function DashboardPage() {
  const { user, dailyTips, challenges, activeChallenge } = useStore();

  const todayTip = dailyTips[new Date().getDay() % dailyTips.length];
  const activeCh = activeChallenge
    ? challenges.find((c) => c.id === activeChallenge)
    : challenges.find((c) => !c.completed);

  const xpPercent = Math.round((user.xp / user.xpToNext) * 100);

  const quickStats = [
    { label: "CO₂ Saved", value: `${user.totalCO2Saved}kg`, icon: Leaf, color: "text-eco-green", bg: "bg-eco-green-light" },
    { label: "Trees Planted", value: user.totalTrees, icon: TreePine, color: "text-eco-green", bg: "bg-eco-green-light" },
    { label: "Challenges", value: user.totalChallenges, icon: Target, color: "text-sky-blue", bg: "bg-sky-blue-light" },
    { label: "Badges", value: user.badges, icon: Award, color: "text-sun-yellow", bg: "bg-sun-yellow-light" },
  ];

  return (
    <main className="min-h-screen bg-surface pb-24">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-eco-green/5 px-5 py-4"
      >
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 font-medium">Welcome back</p>
            <h1 className="text-lg font-bold text-gray-900">{user.name} 👋</h1>
          </div>
          <div className="w-10 h-10 rounded-full bg-eco-green flex items-center justify-center text-white font-bold text-sm">
            {user.avatar}
          </div>
        </div>
      </motion.header>

      <div className="max-w-lg mx-auto px-5 py-5 flex flex-col gap-4">
        {/* Eco Status Card */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="rounded-2xl bg-gradient-to-br from-eco-green to-emerald-600 p-5 text-white shadow-lg shadow-eco-green/20"
        >
          <div className="flex items-center gap-2 mb-2">
            <Leaf className="w-5 h-5" />
            <p className="text-sm font-semibold opacity-90">You&apos;re Making a Difference</p>
          </div>
          <p className="text-3xl font-extrabold mb-1">{user.totalCO2Saved} kg</p>
          <p className="text-sm opacity-80">Total CO₂ saved this year</p>
        </motion.div>

        {/* Level / XP Bar */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="card"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-eco-green-light">
                <Zap className="w-4 h-4 text-eco-green" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Level</p>
                <p className="text-lg font-bold text-gray-900">{user.level}</p>
              </div>
            </div>
            <p className="text-xs text-gray-400">
              {user.xp.toLocaleString()} / {user.xpToNext.toLocaleString()} XP
            </p>
          </div>
          <div className="progress-bar">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${xpPercent}%` }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" as const }}
            />
          </div>
        </motion.div>

        {/* Streak */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="card flex items-center gap-3"
        >
          <div className="p-2 rounded-xl bg-sun-yellow-light">
            <Flame className="w-5 h-5 text-sun-yellow" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-gray-400 font-medium">Current Streak</p>
            <p className="text-xl font-bold text-gray-900">
              🔥 {user.streak} days
            </p>
          </div>
          <span className="badge-sun text-xs px-2 py-0.5 rounded-full">
            Keep it up!
          </span>
        </motion.div>

        {/* Quick Stats Grid */}
        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="grid grid-cols-2 gap-3"
        >
          {quickStats.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="card flex items-center gap-3">
                <div className={`p-2 rounded-xl ${s.bg}`}>
                  <Icon className={`w-4 h-4 ${s.color}`} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">{s.label}</p>
                  <p className="text-lg font-bold text-gray-900">{s.value}</p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Daily Tip */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="card-eco"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-white/60">
              <Lightbulb className="w-5 h-5 text-sun-yellow" />
            </div>
            <div>
              <p className="text-xs font-semibold text-eco-green mb-1">💡 Daily Eco Tip</p>
              <p className="text-sm text-gray-700 leading-relaxed">{todayTip}</p>
            </div>
          </div>
        </motion.div>

        {/* Active Challenge Preview */}
        {activeCh && (
          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold text-gray-800">Active Challenge</h2>
              <Link
                href="/challenges"
                className="text-xs text-eco-green font-semibold flex items-center gap-0.5"
              >
                View all <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            <Link href="/challenges" className="card block hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{activeCh.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-900 truncate">
                    {activeCh.title}
                  </p>
                  <p className="text-xs text-gray-400 truncate">{activeCh.description}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="badge-eco text-xs">
                    -{activeCh.co2Impact}kg CO₂
                  </span>
                  <span className="badge-sky text-xs">
                    +{activeCh.xpReward} XP
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        )}
      </div>

      {/* Bottom Nav */}
      <NavBar />
    </main>
  );
}
