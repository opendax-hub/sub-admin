import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_WITHDRAW_FEE_BY_ID } from './constants';
import { WithdrawFee } from './types';

export const fetchWithdrawFeeById = async (id: number): Promise<WithdrawFee | null> => {
  try {
    return await API.get(config)(`/admin/wallet/withdraw-fee/detail/${id}`);
  } catch (error) {
    return null;
  }
};

export const useFetchWithdrawFeeById = (id: number) => {
  return useQuery(
    [FETCH_WITHDRAW_FEE_BY_ID, id],
    () => fetchWithdrawFeeById(id),
    {
      keepPreviousData: false,
      retry: 2,
      enabled: !!id,
    }
  );
}; 