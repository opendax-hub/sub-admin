import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_WITHDRAW_HISTORY_BY_STATUS } from './constants';
import { WithdrawHistoryListParams, WithdrawHistoryListResponse, WithdrawStatus } from './types';

export const fetchWithdrawHistoryByStatus = async (
  status: WithdrawStatus,
  params?: Omit<WithdrawHistoryListParams, 'status'>
): Promise<WithdrawHistoryListResponse> => {
  try {
    const queryParams = new URLSearchParams();
    
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.withdraw_currency) queryParams.append('withdraw_currency', params.withdraw_currency);
    if (params?.member_id) queryParams.append('member_id', params.member_id);
    if (params?.uid) queryParams.append('uid', params.uid);
    if (params?.start_date) queryParams.append('start_date', params.start_date);
    if (params?.end_date) queryParams.append('end_date', params.end_date);

    const queryString = queryParams.toString();
    const url = `/admin/wallet/withdraw-history/status/${status}${queryString ? `?${queryString}` : ''}`;
    
    return await API.get(config)(url);
  } catch (error) {
    console.error('Error fetching withdraw history by status:', error);
    return {
      success: false,
      data: [],
      pagination: {
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 0
      }
    };
  }
};

export const useFetchWithdrawHistoryByStatus = (
  status: WithdrawStatus,
  params?: Omit<WithdrawHistoryListParams, 'status'>,
  enabled: boolean = true
) => {
  return useQuery(
    [FETCH_WITHDRAW_HISTORY_BY_STATUS, status, params],
    () => fetchWithdrawHistoryByStatus(status, params),
    {
      enabled: enabled && !!status,
      keepPreviousData: true,
      retry: 2,
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
}; 