'use client';

import { useAppStore } from '@/lib/store';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Database, Cpu, Play } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const { idea, setIdea, updateTaskStatus } = useAppStore();
  const router = useRouter();

  const handleStart = () => {
    if (!idea.trim()) return;
    updateTaskStatus('idea', 'done');
    updateTaskStatus('dataset', 'running');
    router.push('/dataset');
  };

  return (
    <div className="max-w-4xl mx-auto mt-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl font-bold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
          What do you want to build?
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Describe your AI training goal. The system will automatically propose a dataset path,
          a quantized Gemma 3B model workflow, and a testing strategy.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="glass-card p-8 relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4 text-violet-400">
            <Sparkles size={20} />
            <span className="font-semibold uppercase tracking-wider text-sm">Idea Intake</span>
          </div>
          
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="e.g., Build a tiny assistant that answers questions about space exploration..."
            className="w-full h-40 bg-black/20 border border-white/10 rounded-xl p-6 text-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all resize-none"
          />

          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-500 flex items-center gap-2">
              <Cpu size={14} />
              <span>Target: Quantized Gemma 3B (GGUF)</span>
            </div>
            
            <button
              onClick={handleStart}
              disabled={!idea.trim()}
              className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-6 py-3 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-violet-500/20"
            >
              Generate Workflow
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        <FeatureCard
          icon={Database}
          title="Auto Dataset"
          description="Generate or import beginner-friendly datasets with automatic cleaning and chunking."
          delay={0.2}
        />
        <FeatureCard
          icon={Cpu}
          title="WebGPU Native"
          description="Train directly in your browser using WebGPU, with graceful fallback to inference."
          delay={0.3}
        />
        <FeatureCard
          icon={Play}
          title="Short Experiments"
          description="Run controlled, measurable experiments instead of endless training loops."
          delay={0.4}
        />
      </div>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-6"
    >
      <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 text-violet-400">
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
    </motion.div>
  );
}
