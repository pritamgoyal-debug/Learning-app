 import { useEffect } from 'react';
 import { useNavigate } from 'react-router-dom';
 import { handbookData } from '@/data/handbookData';
 
 const Index = () => {
   const navigate = useNavigate();
 
   useEffect(() => {
     // Redirect to first subtopic
     const firstTopic = handbookData[0];
     const firstSubtopic = firstTopic.subtopics[0];
     navigate(`/docs/${firstTopic.slug}/${firstSubtopic.slug}`, { replace: true });
   }, [navigate]);
 
   return null;
 };
 
 export default Index;
