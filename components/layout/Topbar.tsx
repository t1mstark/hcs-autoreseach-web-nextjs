'use client';

import { useAppStore } from '@/lib/store';
import { Globe, Save, HardDrive, Cpu, AlertTriangle } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Topbar() {
  const { language, setLanguage, webGpuSupported, setWebGpuSupported } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 0);
    // Check WebGPU support
    if ((navigator as any).gpu) {
      setWebGpuSupported(true);
    } else {
      setWebGpuSupported(false);
    }
    return () => clearTimeout(t);
  }, [setWebGpuSupported]);

  if (!mounted) return null;

  return (
    <header className="glass-panel m-4 mb-0 flex items-center justify-between px-6 py-3 sticky top-4 z-50">
      <div className="flex items-center gap-4">
        <div className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-emerald-400">
          hcs-llm-autotrainer-web
        </div>
        <div className="text-xs text-gray-400 font-mono">v1 beta</div>
      </div>

      <div className="flex items-center gap-6">
        {/* WebGPU Status */}
        <div className="flex items-center gap-2 text-sm">
          {webGpuSupported === true ? (
            <span className="flex items-center gap-1 text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md">
              <Cpu size={14} /> WebGPU Active
            </span>
          ) : webGpuSupported === false ? (
            <span className="flex items-center gap-1 text-amber-400 bg-amber-400/10 px-2 py-1 rounded-md">
              <AlertTriangle size={14} /> Fallback Mode
            </span>
          ) : (
            <span className="text-gray-500">Checking GPU...</span>
          )}
        </div>

        {/* Autosave Status */}
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Save size={14} />
          <span>Autosaved</span>
        </div>

        {/* Backup Status */}
        <div className="flex items-center gap-2 text-sm text-gray-400 hover:text-white cursor-pointer transition-colors">
          <HardDrive size={14} />
          <span>Drive Sync</span>
        </div>

        {/* Language Picker */}
        <div className="flex items-center gap-2">
          <Globe size={16} className="text-gray-400" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as any)}
            className="bg-transparent text-sm font-medium text-white outline-none cursor-pointer hover:text-violet-400 transition-colors"
          >
            <option value="en" className="bg-gray-900">EN</option>
            <option value="de" className="bg-gray-900">DE</option>
            <option value="fr" className="bg-gray-900">FR</option>
          </select>
        </div>
      </div>
    </header>
  );
}
