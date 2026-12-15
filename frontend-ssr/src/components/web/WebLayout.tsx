'use client';

import { ReactNode } from 'react';

export function WebLayout({ children }: { children: ReactNode }) {
  return (
    <div className="web-layout">
      <header className="web-header">
        <nav className="web-navigation">
          {/* WebNavigation component */}
        </nav>
      </header>
      <main className="web-main">{children}</main>
    </div>
  );
}
