'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store/app';
import NavBar from '@/components/NavBar';

const rarityColors: Record<string, string> = {
  common: 'from-gray-400 to-gray-500',
  rare: 'from-blue-400 to-blue-600',
  epic: 'from-purple-400 to-purple-600',
  legendary: 'from-yellow-400 to-amber-600',
};

const rarityLabels: Record<string, string> = {
  common: 'bg-gray-200 text-gray-700',
  rare: 'bg-blue-100 text-blue-700',
  epic: 'bg-purple-100 text-purple-700',
  legendary: 'bg-yellow-100 text-yellow-800',
};

const typeIcons: Record<string, string> = {
  challenge: '🎯',
  carbon: '🌱',
  community: '👥',
  badge: '🏅',
  reward: '🎁',
};

export default function WalletPage() {
  const points = useStore((s) => s.points);
  const user = useStore((s) => s.user);
  const badges = useStore((s) => s.badges);
  const history = useStore((s) => s.history);

  const earnedBadges = badges.filter((b) => b.earnedAt);
  const lockedBadges = badges.filter((b) => !b.earnedAt);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-100 pb-24">
      <div className="max-w-lg mx-auto px-4 pt-6">
        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-center text-green-900 mb-2"
        >
          👛 My Eco Wallet
        </motion.h1>
        <p className="text-center text-green-700 mb-6">
          Your environmental impact portfolio
        </p>

        {/* Stats summary */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="grid grid-cols-3 gap-3 mb-8"
        >
          <div className="card-eco text-center p-4">
            <p className="text-2xl font-bold text-white">{points}</p>
            <p className="text-xs text-green-200">Points</p>
          </div>
          <div className="card-eco text-center p-4">
            <p className="text-2xl font-bold text-white">{earnedBadges.length}</p>
            <p className="text-xs text-green-200">Badges</p>
          </div>
          <div className="card-eco text-center p-4">
            <p className="text-2xl font-bold text-white">#{user.rank}</p>
            <p className="text-xs text-green-200">Rank</p>
          </div>
        </motion.div>

        {/* NFT Badges Gallery */}
        <h2 className="text-xl font-bold text-green-900 mb-4">🏅 NFT Badges</h2>

        {/* Earned badges */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {earnedBadges.map((badge, i) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="card overflow-hidden"
            >
              <div className={`h-2 bg-gradient-to-r ${rarityColors[badge.rarity]}`} />
              <div className="p-3 text-center">
                <span className="text-3xl">{badge.icon}</span>
                <h3 className="font-bold text-sm text-gray-800 mt-1">{badge.name}</h3>
                <p className="text-xs text-gray-500 mt-0.5 leading-tight">{badge.description}</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${rarityLabels[badge.rarity]}`}>
                    {badge.rarity}
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 mt-1">
                  Earned {new Date(badge.earnedAt!).toLocaleDateString()}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Locked badges */}
        {lockedBadges.length > 0 && (
          <>
            <h3 className="text-sm font-semibold text-gray-500 mb-2">🔒 Locked</h3>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {lockedBadges.map((badge, i) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="card overflow-hidden opacity-50 grayscale"
                >
                  <div className="h-2 bg-gray-300" />
                  <div className="p-3 text-center">
                    <span className="text-3xl">{badge.icon}</span>
                    <h3 className="font-bold text-sm text-gray-500 mt-1">{badge.name}</h3>
                    <p className="text-xs text-gray-400 mt-0.5 leading-tight">{badge.description}</p>
                    <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mt-2 ${rarityLabels[badge.rarity]}`}>
                      {badge.rarity}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {/* History timeline */}
        <h2 className="text-xl font-bold text-green-900 mb-4">📜 History</h2>
        <div className="relative pl-6">
          <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-green-200" />
          <div className="space-y-4">
            {history.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className="relative"
              >
                <div className="absolute -left-[18px] top-1 w-6 h-6 rounded-full bg-white border-2 border-green-400 flex items-center justify-center text-xs">
                  {typeIcons[event.type]}
                </div>
                <div className="card p-3 ml-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-sm text-gray-800">{event.title}</h4>
                    {event.co2Saved && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">
                        -{event.co2Saved}kg
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{event.description}</p>
                  <p className="text-[10px] text-gray-400 mt-1">
                    {new Date(event.timestamp).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <NavBar />
    </div>
  );
}
