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
  const clamped = Math.min(100, Math.max(0, progress));

  // Map 0 -> red, 50 -> yellow, 100 -> green (smooth HSL interpolation).
  const hue = clamped <= 50
    ? (0 + (clamped / 50) * 60)   // 0..60
    : (60 + ((clamped - 50) / 50) * 60); // 60..120
  const progressColor = `hsl(${Math.round(hue)} 90% 45%)`;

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
      <span
        className="progress-circle"
        style={
          {
            // CSS variables drive the circular indicator and color transitions.
            ['--progress' as any]: clamped,
            ['--progress-color' as any]: progressColor,
          }
        }
        aria-label={`${clamped}% complete`}
      >
        <span>{clamped}%</span>
      </span>
    </Link>
  );
}
