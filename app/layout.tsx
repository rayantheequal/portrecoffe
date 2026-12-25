import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'Portre Coffee — Coffee, crafted with intention',
  description:
    'A thoughtful coffee experience, from carefully sourced beans to your everyday cup.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
