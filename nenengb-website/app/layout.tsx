import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Neneng B. Batoy Delicacies | Authentic Filipino Kakanin',
  description:
    'Taste the tradition with Neneng B. Batoy Delicacies. Handcrafted authentic Filipino sweets and kakanin made with love — order fresh today.',
  keywords: ['Filipino delicacies', 'kakanin', 'puto', 'sapin-sapin', 'bibingka', 'Filipino food'],
  openGraph: {
    title: 'Neneng B. Batoy Delicacies',
    description: 'Authentic Filipino Delicacies Made with Love',
    type: 'website',
  },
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
