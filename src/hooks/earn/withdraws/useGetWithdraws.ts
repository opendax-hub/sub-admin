import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { GET_WITHDRAWS } from './constants';
import { IWithdrawsResponse, WithdrawStatus } from './types';

export const useGetWithdraws = (options: {
  page: number;
  limit: number;
  currency: string;
  uid: string;
  status: WithdrawStatus | null;
}) => {
  return useQuery<IWithdrawsResponse>(
    [GET_WITHDRAWS, options.page, options.limit, options.status, options.currency, options.uid],
    () =>
      {
        const query = new URLSearchParams();

        if (options.currency) {
          query.append('currency', options.currency);
        }

        if (options.uid) {
          query.append('uid', options.uid);
        }

        if (options.page) {
          query.append('page', options.page.toString());
        }

        if (options.limit) {
          query.append('limit', options.limit.toString());
        }

        if (options.status) {
          query.append('status', options.status);
        }

        return API.get(config)(`/admin/withdraws?${query.toString()}`);
      },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: true,
      retry: false,
      enabled: true,
    }
  );
};
