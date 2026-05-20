'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store/app';
import NavBar from '@/components/NavBar';

export default function CarbonTrackerPage() {
  const carbonData = useStore((s) => s.carbonData);
  const dailyTips = useStore((s) => s.dailyTips);

  const latest = carbonData[carbonData.length - 1];
  const maxVal = Math.max(...carbonData.map((d) => Math.max(d.saved, d.target)));

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-100 pb-24">
      <div className="max-w-lg mx-auto px-4 pt-6">
        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-center text-green-900 mb-2"
        >
          🌍 Carbon Footprint
        </motion.h1>
        <p className="text-center text-green-700 mb-6">
          Track your environmental impact
        </p>

        {/* Summary card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card-eco p-5 mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-200 text-sm uppercase tracking-wider">This Month</p>
              <p className="text-4xl font-bold text-white mt-1">{latest.saved}kg</p>
              <p className="text-green-200 text-sm">CO₂ saved</p>
            </div>
            <div className="text-right">
              <p className="text-green-200 text-sm">Target</p>
              <p className="text-2xl font-bold text-green-200">{latest.target}kg</p>
              <div className="mt-1">
                {latest.saved >= latest.target ? (
                  <span className="inline-block bg-green-400/30 text-green-100 text-xs font-semibold px-3 py-1 rounded-full">
                    ✅ Target Exceeded!
                  </span>
                ) : (
                  <span className="inline-block bg-yellow-400/30 text-yellow-100 text-xs font-semibold px-3 py-1 rounded-full">
                    {(latest.target - latest.saved).toFixed(1)}kg to go
                  </span>
                )}
              </div>
            </div>
          </div>
          {/* Progress bar */}
          <div className="mt-4 bg-white/20 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((latest.saved / latest.target) * 100, 100)}%` }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-full bg-gradient-to-r from-green-300 to-green-100 rounded-full"
            />
          </div>
        </motion.div>

        {/* Monthly chart */}
        <h2 className="text-xl font-bold text-green-900 mb-4">📊 Monthly Progress</h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card p-4 mb-8"
        >
          <div className="flex items-end justify-around gap-2" style={{ height: 180 }}>
            {carbonData.map((d, i) => {
              const savedH = (d.saved / maxVal) * 140;
              const targetH = (d.target / maxVal) * 140;
              return (
                <div key={d.month} className="flex flex-col items-center flex-1 gap-1">
                  <div className="flex items-end gap-1" style={{ height: 150 }}>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: savedH }}
                      transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                      className="w-5 bg-gradient-to-t from-green-600 to-green-400 rounded-t-md"
                      title={`Saved: ${d.saved}kg`}
                    />
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: targetH }}
                      transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                      className="w-3 bg-green-200 rounded-t-md border border-green-300"
                      title={`Target: ${d.target}kg`}
                    />
                  </div>
                  <span className="text-xs font-semibold text-gray-600">{d.month}</span>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-center gap-4 mt-3">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-sm bg-green-500" />
              <span className="text-xs text-gray-600">Saved</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-sm bg-green-200 border border-green-300" />
              <span className="text-xs text-gray-600">Target</span>
            </div>
          </div>
        </motion.div>

        {/* Tips */}
        <h2 className="text-xl font-bold text-green-900 mb-4">💡 Daily Tips</h2>
        <div className="space-y-2">
          {dailyTips.map((tip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.05 }}
              className="card p-3 flex items-start gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 text-sm font-bold shrink-0">
                {i + 1}
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{tip}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <NavBar />
    </div>
  );
}
