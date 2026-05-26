import useSWR from 'swr';
import { swrFetcher } from '../utils/api';

export const useLeaderboard = (classLevel, page = 1) => {
  const { data, error, isLoading } = useSWR(
    classLevel ? `/students/leaderboard/${classLevel}?page=${page}&limit=20` : null,
    swrFetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  );

  return {
    leaderboard: data?.leaderboard || [],
    pagination: data?.pagination || null,
    isLoading,
    error,
  };
};
