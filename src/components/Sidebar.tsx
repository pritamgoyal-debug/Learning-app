 import { handbookData } from '@/data/handbookData';
 import { SidebarSection } from './SidebarSection';
 import type { ProgressMap } from '@/hooks/useProgress';
 
 interface SidebarProps {
   progress: ProgressMap;
 }
 
export function Sidebar({ progress }: SidebarProps) {
  return (
    <aside className="w-full md:w-80 lg:w-96 border-r border-border bg-background overflow-y-auto h-full shrink-0 md:sticky md:top-0">
      {/** Keep the sidebar stationary and independently scrollable if content overflows. */}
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
