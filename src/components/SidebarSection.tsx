 import { useState } from 'react';
 import { ChevronUp, ChevronDown } from 'lucide-react';
 import { cn } from '@/lib/utils';
 import { SidebarItem } from './SidebarItem';
 import type { Topic } from '@/data/handbookData';
 import type { ProgressMap } from '@/hooks/useProgress';
 
 interface SidebarSectionProps {
   topic: Topic;
   progress: ProgressMap;
   defaultOpen?: boolean;
 }
 
 export function SidebarSection({ topic, progress, defaultOpen = false }: SidebarSectionProps) {
   const [isOpen, setIsOpen] = useState(defaultOpen);
 
   return (
     <div className="border-b border-border">
       <button
         onClick={() => setIsOpen(!isOpen)}
         className={cn(
           "w-full flex items-center justify-between py-4 px-4 text-left",
           "hover:bg-nav-hover transition-colors",
           "text-foreground font-medium"
         )}
         aria-expanded={isOpen}
       >
         <span>{topic.title}</span>
         {isOpen ? (
           <ChevronUp className="w-5 h-5 text-muted-foreground" />
         ) : (
           <ChevronDown className="w-5 h-5 text-muted-foreground" />
         )}
       </button>
       
       {isOpen && (
         <div className="bg-background">
           {topic.subtopics.map(subtopic => (
             <SidebarItem
               key={subtopic.id}
               subtopic={subtopic}
               topicSlug={topic.slug}
               progress={progress[subtopic.id] || 0}
             />
           ))}
         </div>
       )}
     </div>
   );
 }