import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: '🎃 Halloween Monster Walk',
  description:
    'Find monsters hidden in the neighbourhood! Check the map for sightings and the monster index for survival tips.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-halloween-black text-gray-100 min-h-screen font-body antialiased">
        <Navigation />
        <main>{children}</main>
        <footer className="border-t border-white/10 py-6 text-center text-xs text-gray-600 mt-16">
          <p>🎃 Halloween Monster Walk &mdash; Stay safe, stay in groups</p>
        </footer>
      </body>
    </html>
  );
}
