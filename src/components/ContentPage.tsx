import { useEffect, useRef, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { getSubtopicBySlug } from '@/data/handbookData';
import { NavigationFooter } from './NavigationFooter';
import { CodeRunner } from './CodeRunner';
 
 interface ContentPageProps {
   onProgressUpdate: (subtopicId: string, progress: number) => void;
 }
 
 export function ContentPage({ onProgressUpdate }: ContentPageProps) {
  const { topicSlug, subtopicSlug } = useParams<{ topicSlug: string; subtopicSlug: string }>();
  const contentRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
 
   const data = topicSlug && subtopicSlug ? getSubtopicBySlug(topicSlug, subtopicSlug) : null;
 
  const handleScroll = useCallback(() => {
    if (!containerRef.current || !contentRef.current || !data) return;

    const container = containerRef.current;
    const content = contentRef.current;

    // Throttle updates to once per animation frame for smoothness.
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      const scrollTop = container.scrollTop;
      const scrollHeight = content.scrollHeight - container.clientHeight;

      if (scrollHeight <= 0) {
        onProgressUpdate(data.subtopic.id, 100);
        rafRef.current = null;
        return;
      }

      // Progress = (currentScroll / totalScrollableHeight) * 100
      const progress = (scrollTop / scrollHeight) * 100;
      onProgressUpdate(data.subtopic.id, progress);
      rafRef.current = null;
    });
  }, [data, onProgressUpdate]);
 
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('scroll', handleScroll);
    // Check initial progress (for short content)
    handleScroll();

    return () => {
      container.removeEventListener('scroll', handleScroll);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [handleScroll]);
 
   // Reset scroll on route change
   useEffect(() => {
     if (containerRef.current) {
       containerRef.current.scrollTop = 0;
     }
   }, [topicSlug, subtopicSlug]);
 
  if (!data) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <p className="text-muted-foreground">Select a topic from the sidebar to get started.</p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="flex-1 min-h-0 overflow-y-auto">
      {/** Make the content pane the only scrollable area. */}
      <div ref={contentRef} className="max-w-3xl mx-auto px-6 py-8 md:px-8 lg:px-12">
        <article className="prose prose-neutral max-w-none">
          <div className="content-markdown" dangerouslySetInnerHTML={{ __html: parseMarkdown(data.subtopic.content) }} />
        </article>
        {data.subtopic.tryItCode && (
          <section className="tryit-section">
            {/** Optional embedded code runner for this subsection. */}
            <CodeRunner
              key={data.subtopic.id}
              runnerId={data.subtopic.id}
              defaultCode={data.subtopic.tryItCode}
            />
          </section>
        )}
        <NavigationFooter
          currentTopicSlug={topicSlug!}
          currentSubtopicSlug={subtopicSlug!}
        />
      </div>
    </div>
   );
 }
 
 // Simple markdown parser (for code blocks, headers, lists, etc.)
 function parseMarkdown(content: string): string {
   return content
     // Code blocks
     .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="code-block"><code>$2</code></pre>')
     // Inline code
     .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
     // Headers
     .replace(/^### (.+)$/gm, '<h3>$1</h3>')
     .replace(/^## (.+)$/gm, '<h2>$1</h2>')
     .replace(/^# (.+)$/gm, '<h1>$1</h1>')
     // Bold
     .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
     // Lists
     .replace(/^- (.+)$/gm, '<li>$1</li>')
     .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
     // Tables
     .replace(/\|(.+)\|/g, (match) => {
       const cells = match.split('|').filter(c => c.trim());
       if (cells.every(c => c.trim().match(/^[-:]+$/))) return '';
       return '<tr>' + cells.map(c => `<td>${c.trim()}</td>`).join('') + '</tr>';
     })
     // Paragraphs
     .replace(/\n\n/g, '</p><p>')
     .replace(/^(?!<[huplt])/gm, '')
     // Wrap in paragraph if needed
     .replace(/^([^<])/gm, '<p>$1')
     .replace(/([^>])$/gm, '$1</p>');
 }
