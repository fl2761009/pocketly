import type { Metadata } from 'next';
import { LayoutSwitcher } from '@/components/shared/LayoutSwitcher';

export const metadata: Metadata = {
  title: 'Frontend SSR',
  description: 'Next.js application with Capacitor support',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <LayoutSwitcher>{children}</LayoutSwitcher>
      </body>
    </html>
  );
}
