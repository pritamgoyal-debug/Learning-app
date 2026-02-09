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
      // Always reflect current scroll position (can increase or decrease).
      return { ...prev, [subtopicId]: Math.min(100, Math.max(0, Math.round(value))) };
    });
  }, []);
 
   const getProgress = useCallback((subtopicId: string): number => {
     return progress[subtopicId] || 0;
   }, [progress]);
 
   return { progress, updateProgress, getProgress };
 }
