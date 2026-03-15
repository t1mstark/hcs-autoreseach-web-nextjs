'use client';

import { useAppStore } from '@/lib/store';
import { motion } from 'motion/react';
import { Database, FileText, UploadCloud, ArrowRight, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DatasetBuilder() {
  const { idea, dataset, setDataset, updateTaskStatus } = useAppStore();
  const [activeTab, setActiveTab] = useState<'auto' | 'manual'>('auto');
  const [generating, setGenerating] = useState(false);
  const router = useRouter();

  const handleGenerate = () => {
    setGenerating(true);
    // Simulate generation
    setTimeout(() => {
      setDataset(`{"instruction": "What is space?", "output": "Space is the boundless three-dimensional extent in which objects and events have relative position and direction."}\n{"instruction": "Who was the first person in space?", "output": "Yuri Gagarin was the first human to journey into outer space."}`);
      setGenerating(false);
    }, 2000);
  };

  const handleNext = () => {
    updateTaskStatus('dataset', 'done');
    updateTaskStatus('tokenizer', 'running');
    router.push('/train');
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dataset Builder</h1>
          <p className="text-gray-400">Prepare your training data for the quantized Gemma 3B model.</p>
        </div>
        
        {idea && (
          <div className="glass-card px-4 py-2 flex items-center gap-3 text-sm max-w-xs">
            <span className="text-violet-400 font-semibold uppercase tracking-wider text-xs">Goal</span>
            <span className="text-gray-300 truncate">{idea}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-1 flex gap-1 rounded-xl w-fit">
            <button
              onClick={() => setActiveTab('auto')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'auto' ? 'bg-violet-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              Auto-Generate
            </button>
            <button
              onClick={() => setActiveTab('manual')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'manual' ? 'bg-violet-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              Manual Input
            </button>
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 min-h-[400px] flex flex-col"
          >
            {activeTab === 'auto' ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <Database size={48} className="text-violet-400 mb-6 opacity-50" />
                <h3 className="text-xl font-semibold text-white mb-3">Generate Starter Dataset</h3>
                <p className="text-gray-400 max-w-md mb-8">
                  Based on your idea, we can generate a beginner-friendly JSONL dataset to kickstart your experiment.
                </p>
                <button
                  onClick={handleGenerate}
                  disabled={generating || !idea}
                  className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-xl font-medium transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {generating ? (
                    <span className="animate-pulse">Generating...</span>
                  ) : (
                    <>
                      <SparklesIcon /> Generate Now
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">JSONL Format</span>
                  <button className="text-violet-400 hover:text-violet-300 text-sm flex items-center gap-1">
                    <UploadCloud size={16} /> Upload File
                  </button>
                </div>
                <textarea
                  value={dataset}
                  onChange={(e) => setDataset(e.target.value)}
                  placeholder='{"instruction": "...", "output": "..."}'
                  className="flex-1 w-full bg-black/30 border border-white/5 rounded-xl p-4 text-sm font-mono text-gray-300 focus:outline-none focus:ring-1 focus:ring-violet-500/50 resize-none"
                />
              </div>
            )}
          </motion.div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Dataset Quality</h3>
            
            <div className="space-y-4">
              <QualityItem icon={CheckCircle2} label="Format" value={dataset ? "Valid JSONL" : "Pending"} status={dataset ? "good" : "neutral"} />
              <QualityItem icon={FileText} label="Samples" value={dataset ? dataset.split('\\n').length.toString() : "0"} status={dataset ? "good" : "neutral"} />
              <QualityItem icon={AlertCircle} label="Noise Level" value={dataset ? "Low" : "Unknown"} status={dataset ? "good" : "neutral"} />
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <h4 className="text-xs font-semibold text-gray-500 uppercase mb-3">Device Recommendation</h4>
              <div className="bg-emerald-500/10 text-emerald-400 text-sm p-3 rounded-lg border border-emerald-500/20">
                Size is optimal for WebGPU inference and small adapter updates.
              </div>
            </div>
          </div>

          <button
            onClick={handleNext}
            disabled={!dataset}
            className="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-6 py-4 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-violet-500/20"
          >
            Proceed to Model
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

function QualityItem({ icon: Icon, label, value, status }: any) {
  const colors = {
    good: 'text-emerald-400',
    warning: 'text-amber-400',
    neutral: 'text-gray-500'
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3 text-sm">
        <Icon size={16} className={colors[status as keyof typeof colors]} />
        <span className="text-gray-300">{label}</span>
      </div>
      <span className="text-sm font-medium text-white">{value}</span>
    </div>
  );
}

function SparklesIcon() {
  return <Sparkles size={18} className="text-violet-300" />;
}
