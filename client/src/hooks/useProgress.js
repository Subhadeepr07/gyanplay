import useSWR from 'swr';
import { swrFetcher } from '../utils/api';

export const useProgress = (studentId) => {
  const { data, error, isLoading, mutate } = useSWR(
    studentId ? `/progress/student/${studentId}` : null,
    swrFetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 10000,
    }
  );

  // Build a quick-lookup map: levelId → progress record
  const progressMap = (data?.progress || []).reduce((acc, p) => {
    if (p.levelId?._id) acc[p.levelId._id] = p;
    else if (p.levelId) acc[p.levelId] = p;
    return acc;
  }, {});

  return {
    progress: data?.progress || [],
    grouped: data?.grouped || {},
    progressMap,
    isLoading,
    error,
    mutate,
  };
};
