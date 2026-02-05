 import { useProgress } from '@/hooks/useProgress';
 import { Layout } from '@/components/Layout';
 import { ContentPage } from '@/components/ContentPage';
 
 export default function DocsPage() {
   const { progress, updateProgress } = useProgress();
 
   return (
     <Layout progress={progress}>
       <ContentPage onProgressUpdate={updateProgress} />
     </Layout>
   );
 }