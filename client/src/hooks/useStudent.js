import useSWR from 'swr';
import { swrFetcher } from '../utils/api';

export const useStudent = (studentId) => {
  const { data, error, isLoading, mutate } = useSWR(
    studentId ? `/students/profile` : null,
    swrFetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      dedupingInterval: 30000,
    }
  );

  return {
    student: data?.student || null,
    isLoading,
    error,
    mutate,
  };
};
