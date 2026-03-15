import type {Metadata} from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css'; // Global styles
import { Topbar } from '@/components/layout/Topbar';
import { Sidebar } from '@/components/layout/Sidebar';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'hcs-llm-autotrainer-web v1 beta',
  description: 'A browser-based AI training studio with WebGPU support, dataset building, and quantized Gemma 3B workflows. Made with ❤️ by hcsmedia.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-[var(--color-background)] text-[var(--color-foreground)] min-h-screen flex flex-col font-sans" suppressHydrationWarning>
        <Topbar />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-4">
            <div className="glass-panel min-h-full p-8">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
