 import { useState, useEffect, useCallback } from 'react';
 
 const STORAGE_KEY = 'handbook-progress';
 
 export type ProgressMap = Record<string, number>;
 
 export function useProgress() {
   const [progress, setProgress] = useState<ProgressMap>(() => {
     if (typeof window === 'undefined') return {};
     const stored = localStorage.getItem(STORAGE_KEY);
     return stored ? JSON.parse(stored) : {};
   });
 
   useEffect(() => {
     localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
   }, [progress]);
 
   const updateProgress = useCallback((subtopicId: string, value: number) => {
     setProgress(prev => {
       const currentProgress = prev[subtopicId] || 0;
       // Only update if new progress is higher
       if (value > currentProgress) {
         return { ...prev, [subtopicId]: Math.min(100, Math.round(value)) };
       }
       return prev;
     });
   }, []);
 
   const getProgress = useCallback((subtopicId: string): number => {
     return progress[subtopicId] || 0;
   }, [progress]);
 
   return { progress, updateProgress, getProgress };
 }