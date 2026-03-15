'use client';

import { useAppStore } from '@/lib/store';
import { Database, GitCommit, Play, FileText, DownloadCloud, Settings, TerminalSquare, Beaker } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Dashboard', href: '/', icon: TerminalSquare },
  { name: 'Control Layer', href: '/control', icon: FileText },
  { name: 'Dataset Builder', href: '/dataset', icon: Database },
  { name: 'Model & Training', href: '/train', icon: Play },
  { name: 'Checkpoints', href: '/checkpoints', icon: GitCommit },
  { name: 'Testing Area', href: '/test', icon: Beaker },
  { name: 'Export & Backup', href: '/export', icon: DownloadCloud },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-shrink-0 glass-panel m-4 mr-0 p-4 flex flex-col justify-between overflow-y-auto">
      <nav className="space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <item.icon size={18} />
              <span className="font-medium text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 space-y-4">
        <div className="glass-card p-4">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Device Health</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Memory</span>
              <span className="text-emerald-400">Stable</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Compute</span>
              <span className="text-emerald-400">Ready</span>
            </div>
          </div>
        </div>

        <div className="text-xs text-center text-gray-600 font-mono mt-4">
          Made with ❤️ by hcsmedia
        </div>
      </div>
    </aside>
  );
}
