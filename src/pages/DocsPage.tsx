import { useProgress } from '@/hooks/useProgress';
import { Layout } from '@/components/Layout';
import { ContentPage } from '@/components/ContentPage';
import { ChatWidget } from '@/components/ChatWidget';
import { getSubtopicBySlug } from '@/data/handbookData';
import { useParams } from 'react-router-dom';

export default function DocsPage() {
  const { progress, updateProgress } = useProgress();
  const { topicSlug, subtopicSlug } = useParams<{ topicSlug: string; subtopicSlug: string }>();
  const data = topicSlug && subtopicSlug ? getSubtopicBySlug(topicSlug, subtopicSlug) : null;

  return (
    <Layout progress={progress}>
      <ContentPage onProgressUpdate={updateProgress} />
      {data && <ChatWidget topic={data.topic.title} subtopic={data.subtopic.title} />}
    </Layout>
  );
}
