import type { ReactNode } from 'react';

type AppLayoutProps = {
  children: ReactNode;
};

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="app-layout">
      <header className="app-header">
        <span className="app-logo">Broadcast</span>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
}
