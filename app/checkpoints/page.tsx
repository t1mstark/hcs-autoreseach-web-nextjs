'use client';

import { useAppStore } from '@/lib/store';
import { motion } from 'motion/react';
import { GitCommit, Download, Upload, Play, Clock, Activity, Star } from 'lucide-react';
import { useState } from 'react';

export default function Checkpoints() {
  const { checkpoints } = useAppStore();
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = (id: string) => {
    const newFavs = new Set(favorites);
    if (newFavs.has(id)) newFavs.delete(id);
    else newFavs.add(id);
    setFavorites(newFavs);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Checkpoints</h1>
          <p className="text-gray-400">Manage, compare, and restore your model states.</p>
        </div>
        
        <div className="flex gap-4">
          <button className="glass-card px-4 py-2 flex items-center gap-2 text-sm hover:bg-white/5 transition-colors">
            <Upload size={16} /> Import
          </button>
          <button className="glass-card px-4 py-2 flex items-center gap-2 text-sm hover:bg-white/5 transition-colors">
            <Download size={16} /> Export All
          </button>
        </div>
      </div>

      {checkpoints.length === 0 ? (
        <div className="glass-card p-12 flex flex-col items-center justify-center text-center">
          <GitCommit size={48} className="text-gray-600 mb-6" />
          <h3 className="text-xl font-semibold text-white mb-2">No Checkpoints Yet</h3>
          <p className="text-gray-400 max-w-md">
            Start a training run to generate checkpoints automatically, or import an existing bundle.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {checkpoints.map((cp, idx) => (
            <motion.div
              key={cp.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 relative group"
            >
              <button
                onClick={() => toggleFavorite(cp.id)}
                className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
                  favorites.has(cp.id) ? 'text-amber-400 bg-amber-400/10' : 'text-gray-500 hover:text-white hover:bg-white/10'
                }`}
              >
                <Star size={16} fill={favorites.has(cp.id) ? "currentColor" : "none"} />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center text-violet-400">
                  <GitCommit size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{cp.id}</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock size={12} />
                    {new Date(cp.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-black/20 rounded-lg p-3 border border-white/5">
                  <div className="text-xs text-gray-500 mb-1">Train Loss</div>
                  <div className="text-sm font-mono text-violet-400">{cp.loss.toFixed(4)}</div>
                </div>
                <div className="bg-black/20 rounded-lg p-3 border border-white/5">
                  <div className="text-xs text-gray-500 mb-1">Val Loss</div>
                  <div className="text-sm font-mono text-emerald-400">{cp.valLoss.toFixed(4)}</div>
                </div>
              </div>

              <p className="text-xs text-gray-400 mb-6 line-clamp-2">{cp.notes}</p>

              <div className="flex gap-2">
                <button className="flex-1 bg-white/5 hover:bg-white/10 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                  <Play size={14} /> Resume
                </button>
                <button className="flex-1 bg-white/5 hover:bg-white/10 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                  <Activity size={14} /> Test
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
