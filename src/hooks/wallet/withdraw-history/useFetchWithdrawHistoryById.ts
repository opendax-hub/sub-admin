import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_WITHDRAW_HISTORY_BY_ID } from './constants';
import { WithdrawHistory } from './types';

export const fetchWithdrawHistoryById = async (id: string): Promise<WithdrawHistory | null> => {
  try {
    const response = await API.get(config)(`/admin/wallet/withdraw-history/detail/${id}`);
    return response.data || null;
  } catch (error) {
    console.error('Error fetching withdraw history by ID:', error);
    return null;
  }
};

export const useFetchWithdrawHistoryById = (id: string, enabled: boolean = true) => {
  return useQuery(
    [FETCH_WITHDRAW_HISTORY_BY_ID, id],
    () => fetchWithdrawHistoryById(id),
    {
      enabled: enabled && !!id,
      retry: 2,
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
}; 