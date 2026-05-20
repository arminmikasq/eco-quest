'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useStore } from '@/store/app';
import { useState } from 'react';

const categoryColors: Record<string, string> = {
  energy: 'badge-sun',
  waste: 'badge-eco',
  transport: 'badge-sky',
  water: 'badge-sky',
  food: 'badge-eco',
  community: 'badge-earth',
};

const difficultyStars = (d: number) => '⭐'.repeat(d);

export default function ChallengeDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { challenges, completeChallenge, setActiveChallenge } = useStore();
  const challenge = challenges.find((c) => c.id === params.id);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  if (!challenge) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-4">😕</p>
          <p className="text-gray-400 mb-4">Challenge not found</p>
          <button onClick={() => router.push('/challenges')} className="btn-eco">
            Back to Challenges
          </button>
        </div>
      </div>
    );
  }

  const badgeClass = categoryColors[challenge.category] || 'badge-eco';
  const progress = challenge.steps ? (completedSteps.size / challenge.steps.length) * 100 : 0;

  const toggleStep = (index: number) => {
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const handleAction = () => {
    if (challenge.completed) return;
    setActiveChallenge(challenge.id);
    completeChallenge(challenge.id);
  };

  return (
    <div className="min-h-screen pb-8">
      {/* Back button */}
      <div className="px-4 pt-4">
        <button
          onClick={() => router.push('/challenges')}
          className="btn-ghost flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          ← Back to Challenges
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-4 mt-4"
      >
        {/* Header */}
        <div className="card-eco text-center mb-6">
          <div className="text-6xl mb-3">{challenge.icon}</div>
          <h1 className="text-2xl font-bold mb-2">{challenge.title}</h1>
          <div className="text-lg mb-2">{difficultyStars(challenge.difficulty)}</div>
          <span className={`${badgeClass} inline-block text-xs px-3 py-1 rounded-full`}>
            {challenge.category}
          </span>
          {challenge.duration && (
            <p className="text-sm text-gray-400 mt-2">⏱️ {challenge.duration}</p>
          )}
        </div>

        {/* Description */}
        <div className="card mb-6">
          <h2 className="font-semibold mb-2">📋 Description</h2>
          <p className="text-gray-300 text-sm leading-relaxed">{challenge.description}</p>
        </div>

        {/* Steps checklist */}
        {challenge.steps && challenge.steps.length > 0 && (
          <div className="card mb-6">
            <h2 className="font-semibold mb-3">✅ Steps</h2>

            {/* Progress bar */}
            <div className="progress-bar mb-4">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <p className="text-xs text-gray-400 mb-3">
              {completedSteps.size} / {challenge.steps.length} completed
            </p>

            <div className="space-y-3">
              {challenge.steps.map((step, i) => (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleStep(i)}
                  className={`w-full flex items-start gap-3 p-3 rounded-xl text-left text-sm transition-all ${
                    completedSteps.has(i)
                      ? 'bg-green-500/10 border border-green-500/30'
                      : 'bg-white/5 border border-white/10'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center text-xs mt-0.5 ${
                      completedSteps.has(i)
                        ? 'bg-green-500 text-white'
                        : 'bg-white/10 text-gray-500'
                    }`}
                  >
                    {completedSteps.has(i) ? '✓' : ''}
                  </span>
                  <span className={completedSteps.has(i) ? 'text-green-400' : 'text-gray-300'}>
                    {step}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Rewards preview */}
        <div className="card mb-6">
          <h2 className="font-semibold mb-3">🎁 Rewards</h2>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 rounded-xl bg-green-500/10">
              <p className="text-2xl mb-1">🌱</p>
              <p className="text-green-400 font-bold">{challenge.co2Impact} kg</p>
              <p className="text-xs text-gray-400">CO₂ Saved</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-yellow-500/10">
              <p className="text-2xl mb-1">⚡</p>
              <p className="text-yellow-400 font-bold">{challenge.xpReward}</p>
              <p className="text-xs text-gray-400">XP</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-blue-500/10">
              <p className="text-2xl mb-1">💎</p>
              <p className="text-blue-400 font-bold">{challenge.pointsReward}</p>
              <p className="text-xs text-gray-400">Points</p>
            </div>
          </div>
        </div>

        {/* Badge preview */}
        {challenge.badge && (
          <div className="card mb-6 text-center">
            <h2 className="font-semibold mb-3">🏅 Badge Reward</h2>
            <div className="inline-flex flex-col items-center p-4 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30">
              <span className="text-4xl mb-1">{challenge.badge.icon || '🏆'}</span>
              <p className="text-sm font-medium text-yellow-400">{challenge.badge.name}</p>
            </div>
          </div>
        )}

        {/* Action button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAction}
          disabled={challenge.completed}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all ${
            challenge.completed
              ? 'bg-green-500/20 text-green-400 border border-green-500/30 cursor-default'
              : 'btn-eco'
          }`}
        >
          {challenge.completed ? '✅ Completed' : '🚀 Start Challenge'}
        </motion.button>
      </motion.div>
    </div>
  );
}
