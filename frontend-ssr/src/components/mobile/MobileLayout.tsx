'use client';

import { ReactNode } from 'react';

export function MobileLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mobile-layout">
      <main className="mobile-main">{children}</main>
      <nav className="mobile-bottom-nav">
        {/* BottomNav component */}
      </nav>
    </div>
  );
}
