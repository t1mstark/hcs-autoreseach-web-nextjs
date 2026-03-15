'use client';

import { useAppStore } from '@/lib/store';
import { motion } from 'motion/react';
import { Cpu, Play, Square, Settings, Activity, GitCommit, AlertTriangle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Train() {
  const { webGpuSupported, trainingStatus, setTrainingStatus, metrics, addMetric, updateTaskStatus, addCheckpoint } = useAppStore();
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  // Simulate training loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (trainingStatus === 'running') {
      interval = setInterval(() => {
        setStep((s) => {
          const newStep = s + 1;
          const loss = Math.max(0.5, 2.5 * Math.exp(-newStep / 50) + Math.random() * 0.2);
          const valLoss = Math.max(0.6, 2.6 * Math.exp(-newStep / 50) + Math.random() * 0.3);
          
          addMetric({ step: newStep, loss, valLoss });
          setProgress(Math.min(100, (newStep / 200) * 100));

          if (newStep % 50 === 0) {
            addCheckpoint({
              id: `ckpt-${newStep}`,
              timestamp: Date.now(),
              step: newStep,
              loss,
              valLoss,
              notes: `Auto-saved at step ${newStep}`
            });
          }

          if (newStep >= 200) {
            setTrainingStatus('completed');
            updateTaskStatus('train', 'done');
            clearInterval(interval);
          }
          return newStep;
        });
      }, 500); // 500ms per step simulation
    }
    return () => clearInterval(interval);
  }, [trainingStatus, addMetric, setTrainingStatus, updateTaskStatus, addCheckpoint]);

  const handleStart = () => {
    setTrainingStatus('running');
    updateTaskStatus('train', 'running');
  };

  const handleStop = () => {
    setTrainingStatus('paused');
    updateTaskStatus('train', 'warning');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Model & Training</h1>
          <p className="text-gray-400">Quantized Gemma 3B GGUF Workflow</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="glass-card px-4 py-2 flex items-center gap-2 text-sm">
            <Cpu size={16} className={webGpuSupported ? 'text-emerald-400' : 'text-amber-400'} />
            <span className="text-gray-300 font-medium">
              {webGpuSupported ? 'WebGPU Active' : 'Fallback Mode'}
            </span>
          </div>
          
          {trainingStatus === 'running' ? (
            <button
              onClick={handleStop}
              className="bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/50 px-6 py-2 rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg shadow-red-500/10"
            >
              <Square size={16} /> Stop Run
            </button>
          ) : (
            <button
              onClick={handleStart}
              disabled={trainingStatus === 'completed'}
              className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/50 px-6 py-2 rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/10 disabled:opacity-50"
            >
              <Play size={16} /> {trainingStatus === 'paused' ? 'Resume' : 'Start Run'}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                <Activity size={16} /> Live Metrics
              </h3>
              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="text-violet-400">● Train Loss</span>
                <span className="text-emerald-400">● Val Loss</span>
              </div>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={metrics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="step" stroke="rgba(255,255,255,0.2)" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} />
                  <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="loss" stroke="#8b5cf6" strokeWidth={2} dot={false} isAnimationActive={false} />
                  <Line type="monotone" dataKey="valLoss" stroke="#10b981" strokeWidth={2} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Settings size={16} /> Configuration
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <ConfigItem label="Model" value="Gemma 3B" />
              <ConfigItem label="Quantization" value="Q4_K_M" />
              <ConfigItem label="Batch Size" value="1 (Adaptive)" />
              <ConfigItem label="Context" value="512 tokens" />
            </div>
            {!webGpuSupported && (
              <div className="mt-4 bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 flex items-start gap-3">
                <AlertTriangle size={18} className="text-amber-400 shrink-0 mt-0.5" />
                <p className="text-sm text-amber-200/80">
                  WebGPU is not detected. The system has automatically fallen back to CPU inference mode. Full training is disabled to prevent browser crashes.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">Progress</h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300">Overall Completion</span>
                  <span className="text-white font-mono">{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-violet-500 to-emerald-500 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <ProgressStat label="Current Step" value={`${step} / 200`} />
                <ProgressStat label="Tokens/sec" value={trainingStatus === 'running' ? "124.5" : "0.0"} />
                <ProgressStat label="Memory" value="2.4 GB / 4.0 GB" />
                <ProgressStat label="Est. Time" value={trainingStatus === 'running' ? "2m 14s" : "--"} />
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <GitCommit size={16} /> Recent Checkpoints
            </h3>
            <div className="space-y-3">
              {metrics.length === 0 && (
                <div className="text-sm text-gray-500 text-center py-4">No checkpoints yet.</div>
              )}
              {metrics.filter((_, i) => (i + 1) % 50 === 0).map((m, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-sm text-gray-300 font-mono">Step {m.step}</span>
                  </div>
                  <span className="text-xs text-gray-500 font-mono">Loss: {m.loss.toFixed(3)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConfigItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-black/20 rounded-lg p-3 border border-white/5">
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className="text-sm font-medium text-white">{value}</div>
    </div>
  );
}

function ProgressStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
      <span className="text-sm text-gray-400">{label}</span>
      <span className="text-sm font-mono text-white">{value}</span>
    </div>
  );
}
