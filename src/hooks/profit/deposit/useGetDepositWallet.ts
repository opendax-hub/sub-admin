import { API } from 'api';
import { GET_DEPOSIT_WALLET } from '../constants';
import { useQuery } from 'react-query';
import { config } from '../config';
import { IProfitWallet } from '../models';

export const getDepositWallet = () => {
  return API.get(config)(`/admin/profit/deposit/accounts`);
};

export const useGetDepositWallet = () => {
  return useQuery<IProfitWallet[]>([GET_DEPOSIT_WALLET], () => getDepositWallet(), {
    keepPreviousData: true,
    refetchOnWindowFocus: true,
    retry: false,
    refetchInterval: false,
  });
};
