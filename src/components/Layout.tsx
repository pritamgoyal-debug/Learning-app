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
     <div className="min-h-screen flex flex-col bg-background">
       <Header />
       <div className="flex flex-1 overflow-hidden">
         <Sidebar progress={progress} />
         {children}
       </div>
     </div>
   );
 }