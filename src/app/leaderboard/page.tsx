'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/app';
import NavBar from '@/components/NavBar';

const tabs = ['Weekly', 'Monthly', 'All-Time'];

export default function LeaderboardPage() {
  const leaderboard = useStore((s) => s.leaderboard);
  const [activeTab, setActiveTab] = useState('Weekly');

  const top3 = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  const podiumOrder = [top3[1], top3[0], top3[2]]; // 2nd, 1st, 3rd
  const podiumSizes = [
    { h: 'h-28', label: '2nd' },
    { h: 'h-36', label: '1st' },
    { h: 'h-24', label: '3rd' },
  ];
  const podiumColors = ['bg-gray-400', 'bg-yellow-500', 'bg-amber-700'];
  const avatarSizes = ['w-16 h-16', 'w-20 h-20', 'w-14 h-14'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-100 pb-24">
      <div className="max-w-lg mx-auto px-4 pt-6">
        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-center text-green-900 mb-2"
        >
          🏆 Eco Leaderboard
        </motion.h1>
        <p className="text-center text-green-700 mb-6">
          Top environmental champions
        </p>

        {/* Tabs */}
        <div className="flex gap-2 justify-center mb-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-white/60 text-green-700 hover:bg-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Podium */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-end justify-center gap-3 mb-8"
        >
          {podiumOrder.map((entry, i) => {
            if (!entry) return null;
            const isUser = entry.name === 'Eco Warrior';
            return (
              <motion.div
                key={entry.rank}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex flex-col items-center"
              >
                {/* Avatar */}
                <div className="relative">
                  <div
                    className={`${avatarSizes[i]} rounded-full flex items-center justify-center text-white font-bold shadow-lg ${
                      isUser ? 'ring-4 ring-green-400' : ''
                    }`}
                    style={{ backgroundColor: i === 1 ? '#D4AF37' : i === 0 ? '#9CA3AF' : '#92400E' }}
                  >
                    {entry.avatar}
                  </div>
                  {i === 1 && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xl">👑</div>
                  )}
                </div>
                <p className={`text-xs font-bold mt-1 ${isUser ? 'text-green-600' : 'text-gray-700'}`}>
                  {entry.name}
                </p>
                <p className="text-xs text-gray-500">{entry.co2Saved}kg CO₂</p>
                {/* Podium bar */}
                <div
                  className={`${podiumSizes[i].h} ${podiumColors[i]} w-20 rounded-t-lg mt-2 flex items-start justify-center pt-2`}
                >
                  <span className="text-white font-bold text-lg">{podiumSizes[i].label}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Rest of leaderboard */}
        <div className="space-y-2">
          <AnimatePresence>
            {rest.map((entry, i) => {
              const isUser = entry.name === 'Eco Warrior';
              return (
                <motion.div
                  key={entry.rank}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  className={`card flex items-center gap-3 p-3 ${
                    isUser ? 'ring-2 ring-green-500 bg-green-50' : ''
                  }`}
                >
                  {/* Rank */}
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-600">
                    {entry.rank}
                  </div>
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white text-sm font-bold">
                    {entry.avatar}
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold text-sm truncate ${isUser ? 'text-green-700' : 'text-gray-800'}`}>
                      {entry.name} {isUser && '(You)'}
                    </p>
                    <p className="text-xs text-gray-500">
                      {entry.co2Saved}kg CO₂ · {entry.challenges} challenges · 🔥 {entry.streak} streak
                    </p>
                  </div>
                  {/* Badge */}
                  <span className="text-lg">{entry.badge}</span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <NavBar />
    </div>
  );
}
