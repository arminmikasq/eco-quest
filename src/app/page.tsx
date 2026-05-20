"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Leaf,
  Target,
  BarChart3,
  Users,
  Award,
  Gift,
  Trophy,
  ArrowRight,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
} as const;

const features = [
  {
    icon: Target,
    title: "Eco Challenges",
    desc: "Daily quests that reduce your carbon footprint",
    color: "text-eco-green",
    bg: "bg-eco-green-light",
  },
  {
    icon: BarChart3,
    title: "Carbon Tracker",
    desc: "Visualize and reduce your environmental impact",
    color: "text-sky-blue",
    bg: "bg-sky-blue-light",
  },
  {
    icon: Users,
    title: "Community Impact",
    desc: "Join forces with eco warriors worldwide",
    color: "text-earth-brown",
    bg: "bg-earth-brown-light",
  },
  {
    icon: Award,
    title: "NFT Badges",
    desc: "Earn unique badges for your achievements",
    color: "text-sun-yellow",
    bg: "bg-sun-yellow-light",
  },
  {
    icon: Gift,
    title: "Green Rewards",
    desc: "Redeem points for eco-friendly rewards",
    color: "text-eco-green",
    bg: "bg-eco-green-light",
  },
  {
    icon: Trophy,
    title: "Leaderboard",
    desc: "Compete and climb the eco ranks",
    color: "text-sky-blue",
    bg: "bg-sky-blue-light",
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-surface relative overflow-hidden">
      {/* Decorative floating elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-16 h-16 bg-eco-green/10 rounded-full"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-40 right-8 w-10 h-10 bg-sky-blue/10 rounded-full"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute bottom-40 left-6 w-12 h-12 bg-sun-yellow/10 rounded-full"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative px-5 pt-16 pb-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-eco-green/10 mb-6"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Leaf className="w-10 h-10 text-eco-green" />
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-4"
        >
          Every Action Counts
          <br />
          <span className="text-eco-green">for Our Planet</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-gray-500 text-base max-w-md mx-auto mb-8 leading-relaxed"
        >
          Turn everyday eco-actions into an epic adventure. Earn XP, collect
          badges, climb the leaderboard, and make a real impact on the
          environment.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col gap-3 max-w-sm mx-auto"
        >
          <Link href="/auth" className="btn-eco text-lg w-full animate-pulse-eco">
            <Sparkles className="w-5 h-5" />
            Start Your Eco Journey
            <ArrowRight className="w-5 h-5 ml-auto" />
          </Link>
          <Link
            href="/dashboard"
            className="btn-ghost text-sm w-full"
          >
            Skip to Dashboard
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* Stats Trust Bar */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.65 }}
        className="px-5 py-5"
      >
        <div className="glass flex items-center justify-center gap-2 py-3 px-4 max-w-sm mx-auto text-center">
          <span className="text-lg">🌍</span>
          <p className="text-sm font-semibold text-gray-700">
            Join <span className="text-eco-green">10,000+</span> eco warriors making a
            difference
          </p>
        </div>
      </motion.section>

      {/* Features Grid */}
      <section className="px-5 py-8">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center text-lg font-bold text-gray-800 mb-6"
        >
          Everything you need to go green
        </motion.h2>

        <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="card flex flex-col items-start gap-2"
              >
                <div className={`p-2 rounded-xl ${f.bg}`}>
                  <Icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="text-sm font-bold text-gray-800">{f.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="px-5 pb-10 pt-4 text-center"
      >
        <div className="card-eco max-w-sm mx-auto py-6">
          <p className="text-sm text-gray-600 mb-4">
            Ready to make an impact? Your eco journey starts now.
          </p>
          <Link href="/auth" className="btn-eco w-full">
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.section>
    </main>
  );
}
