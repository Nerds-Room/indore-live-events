import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LIVE · Indore Verified Events | Tech, AI, Startup & Campus Radar',
  description:
    'Discover upcoming hackathons, AI meetups, startup pitches, and campus workshops across Indore (Vijay Nagar, Bhawarkuan, Super Corridor, IIT Indore).',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased selection:bg-blue-500/30">{children}</body>
    </html>
  );
}
