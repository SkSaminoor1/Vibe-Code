import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vibecoding - Mood Music Generator',
  description: 'Generate procedural tunes from your mood with vibey animations',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
