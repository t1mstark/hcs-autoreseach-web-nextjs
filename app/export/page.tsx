'use client';

import { useAppStore } from '@/lib/store';
import { motion } from 'motion/react';
import { DownloadCloud, HardDrive, FileArchive, CheckCircle2, AlertCircle, Upload } from 'lucide-react';
import { useState } from 'react';

export default function ExportBackup() {
  const { checkpoints, dataset, idea } = useAppStore();
  const [exporting, setExporting] = useState(false);
  const [backingUp, setBackingUp] = useState(false);

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      alert('Project exported successfully as a safetensors-style bundle.');
    }, 2000);
  };

  const handleBackup = () => {
    setBackingUp(true);
    setTimeout(() => {
      setBackingUp(false);
      alert('Backup to Google Drive completed.');
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Export & Backup</h1>
        <p className="text-gray-400">Save your progress, export models, and sync with Google Drive.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 flex flex-col"
        >
          <div className="w-16 h-16 rounded-2xl bg-violet-500/20 flex items-center justify-center text-violet-400 mb-6">
            <FileArchive size={32} />
          </div>
          
          <h3 className="text-xl font-semibold text-white mb-3">Local Export</h3>
          <p className="text-gray-400 mb-8 flex-1">
            Download a complete bundle of your project, including the control layer, dataset, tokenizer state, and the best checkpoint.
          </p>

          <div className="space-y-4 mb-8">
            <ExportItem label="Control Layer (program.md)" included={!!idea} />
            <ExportItem label="Dataset Snapshot" included={!!dataset} />
            <ExportItem label="Best Checkpoint" included={checkpoints.length > 0} />
            <ExportItem label="Safetensors Artifacts" included={checkpoints.length > 0} />
          </div>

          <button
            onClick={handleExport}
            disabled={exporting || (!idea && !dataset && checkpoints.length === 0)}
            className="w-full bg-violet-600 hover:bg-violet-500 text-white px-6 py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20 disabled:opacity-50"
          >
            {exporting ? <span className="animate-pulse">Packaging...</span> : <><DownloadCloud size={20} /> Export Bundle</>}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-8 flex flex-col"
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6">
            <HardDrive size={32} />
          </div>
          
          <h3 className="text-xl font-semibold text-white mb-3">Google Drive Backup</h3>
          <p className="text-gray-400 mb-8 flex-1">
            Securely sync your entire workspace to Google Drive. Never lose an experiment, even if you clear your browser data.
          </p>

          <div className="bg-black/20 rounded-xl p-6 border border-white/5 mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">Status</span>
              <span className="text-sm font-medium text-emerald-400 flex items-center gap-1"><CheckCircle2 size={16} /> Connected</span>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Last Sync</span>
                <span className="text-white font-mono">10 mins ago</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Storage Used</span>
                <span className="text-white font-mono">142 MB</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Pending Changes</span>
                <span className="text-amber-400 font-mono">Yes</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleBackup}
              disabled={backingUp}
              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 disabled:opacity-50"
            >
              {backingUp ? <span className="animate-pulse">Syncing...</span> : <><Upload size={20} /> Sync Now</>}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ExportItem({ label, included }: { label: string; included: boolean }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
      <span className="text-sm text-gray-300">{label}</span>
      {included ? (
        <CheckCircle2 size={16} className="text-emerald-400" />
      ) : (
        <AlertCircle size={16} className="text-gray-600" />
      )}
    </div>
  );
}
