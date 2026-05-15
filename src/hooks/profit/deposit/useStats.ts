import { API } from 'api';
import { GET_STATS } from '../constants';
import { useQuery } from 'react-query';
import { config } from '../config';
import { IProfitStats } from '../models';

export const useGetStats = () => {
  return useQuery<IProfitStats>(
    [GET_STATS],
    () => API.get(config)(`/admin/profit/stats/deposit-withdraw`),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: true,
      retry: false,
      refetchInterval: false,
    }
  );
};
