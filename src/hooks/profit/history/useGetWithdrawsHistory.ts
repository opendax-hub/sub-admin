import { API } from 'api';
import { GET_WITHDRAWS_HISTORY } from '../constants';
import { useQuery } from 'react-query';
import { config } from '../config';
import { IProfitWithdrawHistory } from '../models';

export const getWithdrawHistory = () => {
  return API.get(config)(`/admin/profit/history`);
};

export const useGetWithdrawHistory = () => {
  return useQuery<IProfitWithdrawHistory[]>(
    [GET_WITHDRAWS_HISTORY],
    () => getWithdrawHistory(),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      retry: false,
      refetchInterval: false,
    }
  );
};
