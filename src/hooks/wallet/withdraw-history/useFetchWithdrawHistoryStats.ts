import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_WITHDRAW_HISTORY_STATS } from './constants';
import { WithdrawHistoryStatsResponse } from './types';

export const fetchWithdrawHistoryStats = async (): Promise<WithdrawHistoryStatsResponse> => {
  try {
    return await API.get(config)('/admin/wallet/withdraw-history/stats');
  } catch (error) {
    console.error('Error fetching withdraw history stats:', error);
    return {
      success: false,
      data: {
        total: 0,
        pending: 0,
        processing: 0,
        completed: 0,
        failed: 0,
        cancelled: 0
      }
    };
  }
};

export const useFetchWithdrawHistoryStats = () => {
  return useQuery(
    [FETCH_WITHDRAW_HISTORY_STATS],
    () => fetchWithdrawHistoryStats(),
    {
      retry: 2,
      staleTime: 2 * 60 * 1000, // 2 minutes - stats should be more frequently updated
    }
  );
}; 