 import { Link, useLocation } from 'react-router-dom';
 import { cn } from '@/lib/utils';
 import type { Subtopic } from '@/data/handbookData';
 
 interface SidebarItemProps {
   subtopic: Subtopic;
   topicSlug: string;
   progress: number;
 }
 
 export function SidebarItem({ subtopic, topicSlug, progress }: SidebarItemProps) {
   const location = useLocation();
   const path = `/docs/${topicSlug}/${subtopic.slug}`;
   const isActive = location.pathname === path;
 
   return (
     <Link
       to={path}
       className={cn(
         "flex items-center justify-between py-3 px-4 text-sm border-b border-border transition-colors",
         "hover:bg-nav-hover",
         isActive && "bg-nav-hover font-medium"
       )}
     >
       <span className="text-foreground">{subtopic.title}</span>
       <span className="text-progress-text text-sm font-medium">{progress}%</span>
     </Link>
   );
 }