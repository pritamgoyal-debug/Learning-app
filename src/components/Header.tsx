 import { Menu } from 'lucide-react';
 
 export function Header() {
   return (
     <header className="sticky top-0 z-50 bg-background border-b border-border">
       <div className="h-1 bg-header-accent" />
       <div className="flex items-center justify-between h-14 px-4 md:px-6">
         <h1 className="text-xl font-medium text-foreground">Training Handbook</h1>
         <div className="flex items-center gap-4">
           
           <button className="p-2 hover:bg-nav-hover rounded-md transition-colors md:hidden" aria-label="Menu">
             <Menu className="w-5 h-5 text-muted-foreground" />
           </button>
         </div>
       </div>
     </header>
   );
 }