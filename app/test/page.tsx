'use client';

import { useAppStore } from '@/lib/store';
import { motion } from 'motion/react';
import { FileText, Send, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { useState } from 'react';

export default function TestingArea() {
  const { checkpoints, webGpuSupported } = useAppStore();
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedCheckpoint, setSelectedCheckpoint] = useState(checkpoints[checkpoints.length - 1]?.id || '');

  const handleTest = () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResponse('');
    
    // Simulate inference
    setTimeout(() => {
      setResponse(`This is a simulated response generated using the checkpoint ${selectedCheckpoint || 'latest'}. In a real environment, this would run inference via WebGPU or fallback to a server-side API depending on device capabilities. The prompt was: "${prompt}"`);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Testing Area</h1>
          <p className="text-gray-400">Evaluate model behavior and compare checkpoints.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <select
            value={selectedCheckpoint}
            onChange={(e) => setSelectedCheckpoint(e.target.value)}
            className="glass-card px-4 py-2 text-sm text-white outline-none cursor-pointer hover:bg-white/5 transition-colors appearance-none pr-8"
          >
            <option value="" disabled>Select Checkpoint</option>
            {checkpoints.map(cp => (
              <option key={cp.id} value={cp.id}>{cp.id} (Loss: {cp.valLoss.toFixed(2)})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-0">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="glass-card p-6 flex-1 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-emerald-500 opacity-50" />
            
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6 flex items-center gap-2">
              <Sparkles size={16} /> Output
            </h3>
            
            <div className="flex-1 overflow-y-auto pr-4 space-y-6">
              {response ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/5 rounded-xl p-6 border border-white/10"
                >
                  <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{response}</p>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-500">
                  <FileText size={48} className="mb-4 opacity-20" />
                  <p>Enter a prompt to test the model.</p>
                </div>
              )}
            </div>
          </div>

          <div className="glass-card p-4 flex gap-4 items-end">
            <div className="flex-1">
              <label className="text-xs text-gray-500 uppercase tracking-wider mb-2 block font-semibold">Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleTest();
                  }
                }}
                placeholder="Type your prompt here..."
                className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 resize-none h-24"
              />
            </div>
            <button
              onClick={handleTest}
              disabled={loading || !prompt.trim()}
              className="bg-violet-600 hover:bg-violet-500 text-white p-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed h-24 w-24 flex flex-col items-center justify-center gap-2 shadow-lg shadow-violet-500/20"
            >
              {loading ? <RefreshCw size={24} className="animate-spin" /> : <Send size={24} />}
              <span className="text-xs font-medium">{loading ? 'Running' : 'Send'}</span>
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Inference Settings</h3>
            
            <div className="space-y-4">
              <div>
                <label className="flex justify-between text-xs text-gray-400 mb-2">
                  <span>Temperature</span>
                  <span className="font-mono text-white">0.7</span>
                </label>
                <input type="range" min="0" max="2" step="0.1" defaultValue="0.7" className="w-full accent-violet-500" />
              </div>
              
              <div>
                <label className="flex justify-between text-xs text-gray-400 mb-2">
                  <span>Max Tokens</span>
                  <span className="font-mono text-white">256</span>
                </label>
                <input type="range" min="1" max="2048" step="1" defaultValue="256" className="w-full accent-violet-500" />
              </div>

              <div>
                <label className="flex justify-between text-xs text-gray-400 mb-2">
                  <span>Top P</span>
                  <span className="font-mono text-white">0.9</span>
                </label>
                <input type="range" min="0" max="1" step="0.05" defaultValue="0.9" className="w-full accent-violet-500" />
              </div>
            </div>
          </div>

          {!webGpuSupported && (
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3">
              <AlertCircle size={20} className="text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-amber-400 mb-1">CPU Fallback Active</h4>
                <p className="text-xs text-amber-200/80 leading-relaxed">
                  Inference is running on CPU. Generation may be slower than expected. For optimal performance, use a WebGPU-enabled browser.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
