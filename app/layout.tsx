import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Prediction Market',
  description: 'A production-grade prediction market app',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
