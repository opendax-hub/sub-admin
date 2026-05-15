import { API } from 'api';
import { GET_TRADE_WALLET } from '../constants';
import { useQuery } from 'react-query';
import { config } from '../config';
import { IProfitWallet } from '../models';

export const getTradeWallet = () => {
  return API.get(config)(`/admin/profit/trade/accounts`);
};

export const useGetTradeWallet = () => {
  return useQuery<IProfitWallet[]>([GET_TRADE_WALLET], () => getTradeWallet(), {
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    retry: false,
    refetchInterval: false,
  });
};
