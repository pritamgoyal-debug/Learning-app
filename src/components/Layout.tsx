 import { ReactNode } from 'react';
 import { Header } from './Header';
 import { Sidebar } from './Sidebar';
 import type { ProgressMap } from '@/hooks/useProgress';
 
 interface LayoutProps {
   children: ReactNode;
   progress: ProgressMap;
 }
 
export function Layout({ children, progress }: LayoutProps) {
  return (
    <div className="h-screen flex flex-col bg-background">
      {/** Lock the app to the viewport so only inner panes scroll. */}
      <Header />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/** Allow sidebar/content to manage their own scroll areas. */}
        <Sidebar progress={progress} />
        {children}
      </div>
    </div>
  );
}
