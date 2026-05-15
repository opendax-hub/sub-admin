import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { GET_WALLETS } from './constants';
import { IWalletsResponse } from './types';

export const useGetWallets = (options: {
  page: number;
  limit: number;
  currency: string;
  uid: string;
}) => {
  return useQuery<IWalletsResponse>(
    [GET_WALLETS, options.page, options.limit, options.currency, options.uid],
    () => {
      const query = new URLSearchParams();
      if (options.currency) {
        query.append('currency', options.currency);
      }

      if (options.page) {
        query.append('page', options.page.toString());
      }

      if (options.limit) {
        query.append('limit', options.limit.toString());
      }

      if (options.uid) {
        query.append('uid', options.uid);
      }

      return API.get(config)(`/admin/wallets/user-wallets?${query.toString()}`);
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      retry: false,
      enabled: true,
    }
  );
};
