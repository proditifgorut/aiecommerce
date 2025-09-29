import { useQuery } from '@tanstack/react-query';
import { fetchDashboardData } from '../api/mockApi';

export const useDashboardMetrics = (period: string = '30d') => {
  return useQuery({
    queryKey: ['dashboardData', period],
    queryFn: () => fetchDashboardData(period),
    keepPreviousData: true,
  });
};
