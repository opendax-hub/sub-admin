import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_WITHDRAW_FEES_BY_CURRENCY } from './constants';
import { WithdrawFee } from './types';

export const fetchWithdrawFeesByCurrency = async (currencyId: string): Promise<WithdrawFee[]> => {
  try {
    return await API.get(config)(`/admin/wallet/withdraw-fee/currency/${currencyId}`);
  } catch (error) {
    return [];
  }
};

export const useFetchWithdrawFeesByCurrency = (currencyId: string) => {
  return useQuery(
    [FETCH_WITHDRAW_FEES_BY_CURRENCY, currencyId],
    () => fetchWithdrawFeesByCurrency(currencyId),
    {
      keepPreviousData: false,
      retry: 2,
      enabled: !!currencyId,
    }
  );
}; 