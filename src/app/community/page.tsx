'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store/app';
import NavBar from '@/components/NavBar';

const categoryColors: Record<string, string> = {
  energy: 'badge-sun',
  waste: 'badge-eco',
  transport: 'badge-sky',
  water: 'badge-sky',
  food: 'badge-eco',
  community: 'badge-earth',
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function CommunityPage() {
  const { communityActions, toggleLike } = useStore();

  const totalCO2 = communityActions.reduce((sum, a) => sum + (a.co2Saved || 0), 0);
  const totalActions = communityActions.length;

  return (
    <div className="min-h-screen pb-24">
      <div className="px-4 pt-6">
        <h1 className="text-3xl font-bold text-center mb-6">🌍 Community Impact</h1>

        {/* Impact summary */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="card-eco text-center">
            <p className="text-3xl mb-1">🌱</p>
            <p className="text-2xl font-bold text-green-400">{totalCO2.toFixed(1)}</p>
            <p className="text-xs text-gray-400">kg CO₂ Saved</p>
          </div>
          <div className="card-eco text-center">
            <p className="text-3xl mb-1">⚡</p>
            <p className="text-2xl font-bold text-blue-400">{totalActions}</p>
            <p className="text-xs text-gray-400">Total Actions</p>
          </div>
        </div>

        {/* Community feed */}
        <h2 className="font-semibold text-lg mb-4">Recent Activity</h2>

        <div className="space-y-4">
          {communityActions.map((action, i) => {
            const badgeClass = categoryColors[action.category] || 'badge-eco';
            return (
              <motion.div
                key={action.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="card"
              >
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                    {action.avatar || action.userName?.charAt(0)?.toUpperCase() || '?'}
                  </div>

                  <div className="flex-1 min-w-0">
                    {/* Name + category badge */}
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-semibold text-sm">{action.userName}</span>
                      <span className={`${badgeClass} text-xs px-2 py-0.5 rounded-full`}>
                        {action.category}
                      </span>
                    </div>

                    {/* Action text */}
                    <p className="text-sm text-gray-300 mb-2">{action.action}</p>

                    {/* Bottom row: CO₂ + timestamp + like */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        {action.co2Saved && (
                          <span className="text-green-400">🌱 {action.co2Saved} kg CO₂</span>
                        )}
                        <span>{timeAgo(action.timestamp)}</span>
                      </div>

                      <motion.button
                        whileTap={{ scale: 0.8 }}
                        onClick={() => toggleLike(action.id)}
                        className={`flex items-center gap-1 text-sm transition-colors ${
                          true ? 'text-red-400' : 'text-gray-500 hover:text-red-400'
                        }`}
                      >
                        {true ? '❤️' : '🤍'}
                        {action.likes > 0 && <span className="text-xs">{action.likes}</span>}
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {communityActions.length === 0 && (
          <div className="text-center text-gray-400 mt-12">
            <p className="text-5xl mb-3">🌐</p>
            <p>No community activity yet.</p>
            <p className="text-sm mt-1">Be the first to make an impact!</p>
          </div>
        )}
      </div>

      <NavBar />
    </div>
  );
}
