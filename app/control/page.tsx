'use client';

import { useAppStore } from '@/lib/store';
import { motion } from 'motion/react';
import { FileCode2, Save, Play } from 'lucide-react';
import { useState } from 'react';

export default function ControlLayer() {
  const { idea } = useAppStore();
  
  const [program, setProgram] = useState(`---
# program.md
# Single source of truth for the experiment
---

experiment_name: "gemma-3b-tiny-assistant"
objective: "${idea || 'Build a tiny assistant'}"

dataset:
  source: "auto-generated"
  size: "10k samples"
  split: "90/10 train/val"

tokenizer:
  choice: "gemma-tokenizer"
  vocab_size: 256000

model:
  choice: "gemma-3b"
  quantization: "Q4_K_M"
  backend: "webgpu"

training:
  sequence_length: 512
  batch_size: 1
  learning_rate: 3e-4
  budget: "200 steps"
  
checkpoints:
  frequency: 50
  keep_best: true

validation:
  frequency: 10
  metric: "val_loss"

export:
  format: "safetensors"
  auto_backup: true
`);

  return (
    <div className="max-w-5xl mx-auto h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Control Layer</h1>
          <p className="text-gray-400">The program.md single source of truth for your experiment.</p>
        </div>
        
        <div className="flex gap-4">
          <button className="glass-card px-4 py-2 flex items-center gap-2 text-sm hover:bg-white/5 transition-colors">
            <Save size={16} /> Save Config
          </button>
          <button className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 shadow-lg shadow-violet-500/20">
            <Play size={16} /> Apply & Run
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card flex-1 flex flex-col overflow-hidden min-h-[500px]"
      >
        <div className="bg-black/40 border-b border-white/5 px-4 py-3 flex items-center gap-2">
          <FileCode2 size={16} className="text-violet-400" />
          <span className="text-sm font-mono text-gray-300">program.md</span>
        </div>
        
        <textarea
          value={program}
          onChange={(e) => setProgram(e.target.value)}
          className="flex-1 w-full bg-transparent p-6 text-sm font-mono text-gray-300 focus:outline-none resize-none leading-relaxed"
          spellCheck={false}
        />
      </motion.div>
    </div>
  );
}
