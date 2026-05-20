'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/app';
import NavBar from '@/components/NavBar';

const categories = [
  { key: 'all', label: 'All' },
  { key: 'voucher', label: 'Vouchers' },
  { key: 'donation', label: 'Donations' },
  { key: 'merch', label: 'Merch' },
  { key: 'experience', label: 'Experiences' },
];

export default function RewardsPage() {
  const rewards = useStore((s) => s.rewards);
  const points = useStore((s) => s.points);
  const redeemReward = useStore((s) => s.redeemReward);
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? rewards
      : rewards.filter((r) => r.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-100 pb-24">
      <div className="max-w-lg mx-auto px-4 pt-6">
        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-center text-green-900 mb-2"
        >
          🎁 Green Rewards
        </motion.h1>
        <p className="text-center text-green-700 mb-4">
          Redeem points for real-world impact
        </p>

        {/* Points balance */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card-eco text-center p-4 mb-6"
        >
          <p className="text-sm text-green-200 uppercase tracking-wider">Your Balance</p>
          <p className="text-4xl font-bold text-white mt-1">{points.toLocaleString()}</p>
          <p className="text-sm text-green-200">eco points</p>
        </motion.div>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.key
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-white/60 text-green-700 hover:bg-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Reward cards */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((reward, i) => {
              const canRedeem = reward.available && points >= reward.pointsCost;
              return (
                <motion.div
                  key={reward.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  className={`card p-4 ${!reward.available ? 'opacity-60' : ''}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-2xl">
                      {reward.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-gray-800">{reward.title}</h3>
                          <p className="text-sm text-gray-500">{reward.description}</p>
                          <p className="text-xs text-green-600 mt-1">by {reward.partner}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="inline-block bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">
                            {reward.pointsCost} pts
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => redeemReward(reward.id)}
                        disabled={!canRedeem}
                        className={`mt-3 w-full py-2 rounded-xl text-sm font-semibold transition-all ${
                          canRedeem
                            ? 'btn-eco'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {!reward.available
                          ? 'Unavailable'
                          : points < reward.pointsCost
                          ? 'Not Enough Points'
                          : 'Redeem Now'}
                      </button>
                    </div>
                  </div>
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
