import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { GET_DISTRIBUTION_STATISTICS } from '../constants';
import { DistributionStatistic } from '../types/distribution';

const get = () => {
  return API.get(config)(`/admin/distributions-statistic`);
};

export const useGetDistributionStatistics = () => {
  return useQuery<DistributionStatistic[]>(
    [GET_DISTRIBUTION_STATISTICS],
    () => get(),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      retry: false,
      refetchInterval: false,
    }
  );
};
