'use client';


import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/app';
import NavBar from '@/components/NavBar';

const categories = ['All', 'Energy', 'Waste', 'Transport', 'Water', 'Food', 'Community'] as const;

const categoryColors: Record<string, string> = {
  energy: 'badge-sun',
  waste: 'badge-eco',
  transport: 'badge-sky',
  water: 'badge-sky',
  food: 'badge-eco',
  community: 'badge-earth',
};

const difficultyStars = (d: number) => '⭐'.repeat(d);

export default function ChallengesPage() {
  const router = useRouter();
  const { challenges, selectedCategory, setSelectedCategory } = useStore();

  const filtered =
    selectedCategory === 'All'
      ? challenges
      : challenges.filter((c) => c.category === selectedCategory);

  return (
    <div className="min-h-screen pb-24">
      <div className="px-4 pt-6">
        <h1 className="text-3xl font-bold text-center mb-6">🌿 Eco Challenges</h1>

        {/* Category filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn-ghost whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Challenge cards grid */}
        <div className="grid grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((challenge, i) => {
              const badgeClass = categoryColors[challenge.category] || 'badge-eco';
              return (
                <motion.div
                  key={challenge.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => router.push(`/challenges/${challenge.id}`)}
                  className="card-eco cursor-pointer relative overflow-hidden"
                >
                  {challenge.completed && (
                    <div className="absolute top-2 right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs z-10">
                      ✓
                    </div>
                  )}

                  <div className="text-4xl mb-2">{challenge.icon}</div>
                  <h3 className="font-semibold text-sm mb-1 line-clamp-2">{challenge.title}</h3>
                  <div className="text-xs mb-2">{difficultyStars(challenge.difficulty)}</div>

                  <div className={`badge-${badgeClass.split('-')[1]} inline-block text-xs px-2 py-0.5 rounded-full mb-2`}>
                    {challenge.category}
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-400 mt-auto">
                    <span>🌱 {challenge.co2Impact} kg CO₂</span>
                    <span>⚡ {challenge.xpReward} XP</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center text-gray-400 mt-12">
            <p className="text-4xl mb-2">🔍</p>
            <p>No challenges in this category yet.</p>
          </div>
        )}
      </div>

      <NavBar />
    </div>
  );
}
