 import { Link } from 'react-router-dom';
 import { ChevronLeft, ChevronRight } from 'lucide-react';
 import { cn } from '@/lib/utils';
 import { getAllSubtopics } from '@/data/handbookData';
 
 interface NavigationFooterProps {
   currentTopicSlug: string;
   currentSubtopicSlug: string;
 }
 
 export function NavigationFooter({ currentTopicSlug, currentSubtopicSlug }: NavigationFooterProps) {
   const allSubtopics = getAllSubtopics();
   const currentIndex = allSubtopics.findIndex(
     item => item.topic.slug === currentTopicSlug && item.subtopic.slug === currentSubtopicSlug
   );
 
   const prev = currentIndex > 0 ? allSubtopics[currentIndex - 1] : null;
   const next = currentIndex < allSubtopics.length - 1 ? allSubtopics[currentIndex + 1] : null;
 
   return (
     <div className="flex items-center justify-between border-t border-border mt-12 pt-6">
       {prev ? (
         <Link
           to={`/docs/${prev.topic.slug}/${prev.subtopic.slug}`}
           className={cn(
             "flex items-center gap-2 px-4 py-2 rounded-md",
             "text-muted-foreground hover:text-foreground hover:bg-nav-hover",
             "transition-colors"
           )}
         >
           <ChevronLeft className="w-4 h-4" />
           <span className="text-sm">Previous</span>
         </Link>
       ) : (
         <div />
       )}
 
       {next ? (
         <Link
           to={`/docs/${next.topic.slug}/${next.subtopic.slug}`}
           className={cn(
             "flex items-center gap-2 px-4 py-2 rounded-md",
             "text-muted-foreground hover:text-foreground hover:bg-nav-hover",
             "transition-colors"
           )}
         >
           <span className="text-sm">Next</span>
           <ChevronRight className="w-4 h-4" />
         </Link>
       ) : (
         <div />
       )}
     </div>
   );
 }