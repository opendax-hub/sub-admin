import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_ALL_WITHDRAW_FEES } from './constants';
import { WithdrawFee } from './types';

export const fetchAllWithdrawFees = async (): Promise<WithdrawFee[]> => {
  try {
    return await API.get(config)(`/admin/wallet/withdraw-fee/list`);
  } catch (error) {
    return [];
  }
};

export const useFetchAllWithdrawFees = () => {
  return useQuery(
    [FETCH_ALL_WITHDRAW_FEES],
    () => fetchAllWithdrawFees(),
    {
      keepPreviousData: false,
      retry: 2,
    }
  );
}; 