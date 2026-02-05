 import { handbookData } from '@/data/handbookData';
 import { SidebarSection } from './SidebarSection';
 import type { ProgressMap } from '@/hooks/useProgress';
 
 interface SidebarProps {
   progress: ProgressMap;
 }
 
 export function Sidebar({ progress }: SidebarProps) {
   return (
     <aside className="w-full md:w-80 lg:w-96 border-r border-border bg-background overflow-y-auto">
       <nav>
         {handbookData.map((topic, index) => (
           <SidebarSection
             key={topic.id}
             topic={topic}
             progress={progress}
             defaultOpen={index === 0}
           />
         ))}
       </nav>
     </aside>
   );
 }